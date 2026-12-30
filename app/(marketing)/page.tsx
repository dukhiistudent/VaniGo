import {
  ClerkLoaded,
  ClerkLoading,
  SignInButton,
  SignUpButton,
  Show,
} from "@clerk/nextjs";
import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function MarketingPage() {
  return (
    <div className="mx-auto flex w-full max-w-[988px] flex-1 flex-col items-center justify-center gap-8 p-4 lg:flex-row lg:gap-12">
      <div className="relative mb-2 h-[240px] w-[240px] shrink-0 lg:mb-0 lg:h-[424px] lg:w-[424px]">
        <Image
          src="/hero.svg"
          alt="VaniGo Sanskrit learning illustration"
          fill
          priority
        />
      </div>

      <div className="flex max-w-[500px] flex-col items-center gap-y-5">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-green-700">
          A story-led Sanskrit journey
        </p>

        <h1 className="text-center text-3xl font-extrabold leading-tight text-neutral-800 lg:text-5xl">
          Walk through the Ramayana. Learn Sanskrit along the way.
        </h1>

        <p className="max-w-[430px] text-center text-base leading-7 text-neutral-500 lg:text-lg">
          Meet the characters, understand the words, and build your first
          Sanskrit sentences through short, interactive lessons.
        </p>

        <div className="flex w-full max-w-[330px] flex-col items-center gap-y-3 pt-2">
          <ClerkLoading>
            <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
          </ClerkLoading>

          <ClerkLoaded>
            <Show when="signed-in">
              <Button size="lg" variant="secondary" className="w-full" asChild>
                <Link href="/learn" prefetch>
                  Continue Learning
                </Link>
              </Button>
            </Show>

            <Show when="signed-out">
              <SignUpButton mode="modal">
                <Button size="lg" variant="secondary" className="w-full">
                  Start Learning
                </Button>
              </SignUpButton>

              <SignInButton mode="modal">
                <Button size="lg" variant="primaryOutline" className="w-full">
                  I already have an account
                </Button>
              </SignInButton>
            </Show>
          </ClerkLoaded>
        </div>
      </div>
    </div>
  );
}
