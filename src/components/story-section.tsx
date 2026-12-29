"use client";

import { DotGrid } from "@/components/react-bits/dot-grid";

type Props = {
  title: string;
  body: string;
};

export function StorySection({ title, body }: Props) {
  return (
    <section id="story" className="relative isolate overflow-hidden border-b border-zinc-200/80 bg-white">
      <DotGrid />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="heading-section text-zinc-900">{title}</h2>
        <div className="mt-6 max-w-measure space-y-5 text-base leading-cjk text-zinc-600">
          {body.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 12)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
