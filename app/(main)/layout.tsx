import type { PropsWithChildren } from "react";
import { MobileHeader } from "@/components/mobile-header";
import { Sidebar } from "@/components/sidebar";
const MainLayout = ({ children }: PropsWithChildren) => (
  <div className="vanigo-app-main">
    <MobileHeader />
    <Sidebar className="hidden lg:fixed lg:flex" />
    <main className="vanigo-main-content pt-[56px] lg:pl-[260px] lg:pt-0"><div className="vanigo-main-content-inner">{children}</div></main>
  </div>
);
export default MainLayout;
