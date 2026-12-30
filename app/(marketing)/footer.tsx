import Link from "next/link";
import { links } from "@/config";
export const Footer = () => (
  <footer className="vanigo-marketing-footer">
    <div className="vanigo-footer-inner"><p>VaniGo · Sanskrit, discovered through the Ramayana.</p><Link href={links.sourceCode} target="_blank" rel="noreferrer noopener">Explore the project</Link></div>
  </footer>
);
