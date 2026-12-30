import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import Stripe from "stripe";

import { getStripe } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!process.env.STRIPE_API_SECRET_KEY || !webhookSecret) {
    return new NextResponse("Stripe webhooks are not configured.", {
      status: 503,
    });
  }

  const signature = (await headers()).get("Stripe-Signature");

  if (!signature) {
    return new NextResponse("Missing Stripe signature.", { status: 400 });
  }

  const body = await req.text();
  const stripe = getStripe();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return new NextResponse("Invalid Stripe webhook signature.", {
      status: 400,
    });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  // Load the database only for event types that update subscription records.
  if (
    event.type === "checkout.session.completed" ||
    event.type === "invoice.payment_succeeded"
  ) {
    const [{ default: db }, { userSubscription }] = await Promise.all([
      import("@/db/drizzle"),
      import("@/db/schema"),
    ]);

    if (event.type === "checkout.session.completed") {
      if (!session?.metadata?.userId) {
        return new NextResponse("User id is required.", { status: 400 });
      }

      const subscription = await stripe.subscriptions.retrieve(
        session.subscription as string
      );

      await db.insert(userSubscription).values({
        userId: session.metadata.userId,
        stripeSubscriptionId: subscription.id,
        stripeCustomerId: subscription.customer as string,
        stripePriceId: subscription.items.data[0].price.id,
        stripeCurrentPeriodEnd: new Date(
          subscription.items.data[0].current_period_end * 1000
        ),
      });
    }

    if (event.type === "invoice.payment_succeeded") {
      const invoice = event.data.object as Stripe.Invoice;
      const subscriptionId = invoice.parent?.subscription_details?.subscription;

      if (!subscriptionId || typeof subscriptionId !== "string") {
        return new NextResponse(null, { status: 200 });
      }

      const subscription = await stripe.subscriptions.retrieve(subscriptionId);

      await db
        .update(userSubscription)
        .set({
          stripePriceId: subscription.items.data[0].price.id,
          stripeCurrentPeriodEnd: new Date(
            subscription.items.data[0].current_period_end * 1000
          ),
        })
        .where(
          (await import("drizzle-orm")).eq(
            userSubscription.stripeSubscriptionId,
            subscription.id
          )
        );
    }
  }

  return new NextResponse(null, { status: 200 });
}
