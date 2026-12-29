"use client";

import Image from "next/image";
import { publicAssetPath } from "@/lib/public-asset-path";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

type Props = {
  title: string;
  body: string;
  cta: string;
  ctaHref: string;
};

const PROMO_BG = "/ad-stock/04-hair-tools-blowdry.webp";

export function ShopPromoBanner(p: Props) {
  const bgSrc = publicAssetPath(PROMO_BG);
  return (
    <div className="relative isolate w-full overflow-hidden border-y border-amber-900/30 text-white">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={bgSrc}
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-amber-950/93 via-zinc-900/90 to-amber-950/93"
          aria-hidden
        />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 sm:py-10">
        <div className="max-w-2xl">
          <h2 className="label-eyebrow tracking-label-wide text-amber-200/90">{p.title}</h2>
          <p className="mt-2.5 text-base leading-cjk text-zinc-200 sm:text-lg">{p.body}</p>
        </div>
        <ShimmerButton
          type="button"
          background="#ffffff"
          shimmerColor="#f59e0b"
          className="w-full shrink-0 !text-zinc-900 sm:w-auto"
          onClick={() => {
            window.location.assign(p.ctaHref);
          }}
        >
          <span className="relative z-10 text-sm font-semibold text-zinc-900">{p.cta}</span>
        </ShimmerButton>
      </div>
    </div>
  );
}
