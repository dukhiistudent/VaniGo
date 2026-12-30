import Link from "next/link";

import { links } from "@/config";

export const Footer = () => {
  return (
    <footer className="hidden h-20 w-full border-t-2 border-slate-200 px-4 lg:block">
      <div className="mx-auto flex h-full max-w-screen-lg items-center justify-between">
        <p className="text-sm font-medium text-neutral-500">
          VaniGo · Learn Sanskrit through the Ramayana.
        </p>
        <Link
          href={links.sourceCode}
          target="_blank"
          rel="noreferrer noopener"
          className="text-sm font-bold text-green-700 hover:text-green-800"
        >
          View source
        </Link>
      </div>
    </footer>
  );
};
