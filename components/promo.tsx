import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export const Promo = () => (
  <div className="vanigo-promo-panel space-y-4">
    <div className="flex items-center gap-x-3"><Image src="/unlimited.svg" alt="VaniGo Pro" height={31} width={31} /><div><h3>Go beyond the basics</h3><p>Unlock more room for daily practice.</p></div></div>
    <Button variant="secondary" className="w-full" size="lg" asChild><Link href="/shop" prefetch>Explore VaniGo Pro</Link></Button>
  </div>
);
