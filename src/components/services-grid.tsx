"use client";

import { motion } from "motion/react";
import { BorderBeam } from "@/components/magicui/border-beam";
import { salonEaseOut } from "@/lib/salon-easing";

type Item = { title: string; body: string };

export function ServicesGrid({ items }: { items: Item[] }) {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          className="group relative overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-8 shadow-sm"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: index * 0.08, ease: salonEaseOut }}
          whileHover={{ y: -4 }}
        >
          <BorderBeam duration={8} delay={index * 1.4} size={70} />
          <h3 className="heading-card text-zinc-900">{item.title}</h3>
          <p className="mt-4 text-sm leading-cjk text-zinc-600">{item.body}</p>
        </motion.div>
      ))}
    </div>
  );
}
