import type { PropsWithChildren } from "react";

import { Character } from "@/components/characters/character";

export default function AuthLayout({ children }: PropsWithChildren) {
  return <main className="auth"><Character id="hanuman" mood="talk" />{children}</main>;
}
