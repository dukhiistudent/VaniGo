"use client";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
type SidebarItemProps = { label: string; icon: LucideIcon; href: string };
export const SidebarItem = ({ label, icon: Icon, href }: SidebarItemProps) => {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/learn" && pathname.startsWith(`${href}/`));
  return <Link href={href} prefetch aria-current={isActive ? "page" : undefined} className={cn("vanigo-nav-item", isActive && "vanigo-nav-item-active")}><Icon size={19} strokeWidth={2.1} /><span>{label}</span></Link>;
};
