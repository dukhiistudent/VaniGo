"use client";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { XIcon } from "lucide-react";
type BannerProps = { hide: boolean; setHide: Dispatch<SetStateAction<boolean>> };
const BANNER_KEY = "hide-vanigo-banner";
const Banner = ({ hide, setHide }: BannerProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const hideBanner = localStorage.getItem(BANNER_KEY);
    if (hideBanner) return;
    setHide(false);
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setHide]);
  const handleBannerClose = () => { setHide(true); localStorage.setItem(BANNER_KEY, "1"); };
  if (hide || isScrolled) return null;
  return (
    <div id="sticky-banner" className="vanigo-announcement">
      <span>✦ <strong>Your Sanskrit story begins here.</strong> Learn through the people and places of the Ramayana.</span>
      <button onClick={handleBannerClose} type="button" className="vanigo-announcement-close" aria-label="Dismiss announcement"><XIcon size={12} strokeWidth={2.5} /></button>
    </div>
  );
};
export default Banner;
