import type { PropsWithChildren } from "react";
export const StickyWrapper = ({ children }: PropsWithChildren) => (
  <aside className="vanigo-sticky-wrapper hidden lg:block"><div className="vanigo-sticky-inner">{children}</div></aside>
);
