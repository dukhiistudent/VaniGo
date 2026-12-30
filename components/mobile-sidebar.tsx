import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "./sidebar";
export const MobileSidebar = () => (
  <Sheet>
    <SheetTrigger className="vanigo-mobile-trigger" aria-label="Open navigation"><Menu size={19} /></SheetTrigger>
    <SheetContent className="z-[100] border-r border-[#e7ddcb] bg-[#fffdf7] p-0" side="left"><Sidebar /></SheetContent>
  </Sheet>
);
