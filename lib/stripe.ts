import Stripe from "stripe";

let stripeClient: Stripe | undefined;

/**
 * Create the Stripe client only when a billing or webhook request needs it.
 * This keeps builds and non-payment routes working when Stripe is not configured.
 */
export const getStripe = (): Stripe => {
  if (stripeClient) return stripeClient;

  const secretKey = process.env.STRIPE_API_SECRET_KEY;

  if (!secretKey) {
    throw new Error(
      "Stripe is not configured. Set STRIPE_API_SECRET_KEY to enable billing."
    );
  }

  stripeClient = new Stripe(secretKey, {
    apiVersion: "2026-10-28.endive",
    typescript: true,
  });

  return stripeClient;
};
