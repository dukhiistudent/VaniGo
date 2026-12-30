import Image from "next/image";
import Link from "next/link";
import { MobileSidebar } from "./mobile-sidebar";
export const MobileHeader = () => (
  <nav className="vanigo-mobile-header lg:hidden">
    <MobileSidebar />
    <Link href="/learn" className="vanigo-mobile-brand"><Image src="/vanigo-mark.svg" alt="" width={29} height={29} />VaniGo</Link>
    <span className="w-[39px]" aria-hidden />
  </nav>
);
