import type { PropsWithChildren } from "react";

import { Nav, UserMenu } from "@/components/nav";
import { StatRow } from "@/components/stats";
import { getStats } from "@/db/queries";

export default async function MainLayout({ children }: PropsWithChildren) {
  const stats = await getStats();
  return (
    <div className="shell">
      <Nav guest={stats.guest} />
      <div className="main"><div className="topbar"><StatRow stats={stats} /><UserMenu guest={stats.guest} /></div>{children}</div>
    </div>
  );
}
