"use client";

import { Root as Switch, SwitchThumb } from "@animate-ui/react/primitives/radix-ui/switch";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { swapLocaleHref } from "@/lib/locale-path";

type Props = {
  locale: string;
};

export function SalonLocaleSwitch({ locale }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [hash, setHash] = useState("");
  const english = locale === "en";

  useEffect(() => {
    const sync = () => {
      if (typeof window === "undefined") {
        return;
      }
      setHash(window.location.hash);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  function go(nextEnglish: boolean) {
    const href = swapLocaleHref(pathname, nextEnglish ? "en" : "zh-HK", hash);
    router.push(href);
  }

  return (
    <div className="ml-0 flex items-center gap-1.5 pl-0.5 text-xs sm:ml-1 sm:text-sm">
      <span className={english ? "text-zinc-500" : "font-medium text-zinc-900"}>繁</span>
      <Switch
        checked={english}
        onCheckedChange={go}
        aria-label={english ? "Switch to Chinese" : "Switch to English"}
        className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-zinc-300 bg-zinc-200 px-0.5 data-[state=checked]:bg-zinc-900"
      >
        <SwitchThumb className="block size-4 rounded-full bg-white shadow-sm data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0" />
      </Switch>
      <span className={english ? "font-medium text-zinc-900" : "text-zinc-500"}>EN</span>
    </div>
  );
}
