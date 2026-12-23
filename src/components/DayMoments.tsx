"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/db/schema";
import { formatUZS } from "@/lib/format";
import { useCart } from "./CartContext";

interface Moment {
  id: string;
  label: string;
  time: string;
  icon: string;
  title: string;
  text: string;
  slugs: [string, string];
  bg: string;
}

const MOMENTS: Moment[] = [
  {
    id: "morning",
    label: "Ertalab",
    time: "07:00 – 11:00",
    icon: "wb_twilight",
    title: "Kunni kuchli boshlang",
    text: "Ikki hissa espressoli Flat White va qarsildoq sariyogʻli kruassan — ishga yoʻl-yoʻlakay eng mukammal nonushta.",
    slugs: ["flat-white", "butter-croissant"],
    bg: "from-[#F7E6D6] to-[#F2E2DA]",
  },
  {
    id: "lunch",
    label: "Tushlik",
    time: "12:00 – 16:00",
    icon: "light_mode",
    title: "Tezkor va toʻyimli tushlik",
    text: "Issiq eritilgan pishloqli toust va salqin Iced Matcha — 10 daqiqada tayyor, navbatsiz olib keting.",
    slugs: ["cheese-tomato-toastie", "iced-matcha-latte"],
    bg: "from-[#E9F1E4] to-[#F2E2DA]",
  },
  {
    id: "evening",
    label: "Kechqurun",
    time: "17:00 – 23:00",
    icon: "dark_mode",
    title: "Qishki oqshom uchun iliqlik",
    text: "Qaymoqli Black Forest issiq shokoladi va yumshoq chernikali mafin — doʻstlar bilan suhbatga ajoyib hamroh.",
    slugs: ["black-forest-hot-chocolate", "blueberry-muffin"],
    bg: "from-[#EBDDE6] to-[#F2E2DA]",
  },
];

const COMBO_DISCOUNT = 0.1;

export function DayMoments({ products }: { products: Product[] }) {
  const { addItem } = useCart();
  const [active, setActive] = useState(MOMENTS[0].id);
  const [added, setAdded] = useState(false);

  const moment = MOMENTS.find((m) => m.id === active)!;
  const pair = useMemo(
    () =>
      moment.slugs
        .map((s) => products.find((p) => p.slug === s))
        .filter((p): p is Product => Boolean(p)),
    [moment, products]
  );

  const full = pair.reduce((s, p) => s + p.priceUzs, 0);
  const combo = Math.round((full * (1 - COMBO_DISCOUNT)) / 1000) * 1000;

  const addCombo = () => {
    const ratio = combo / full;
    for (const p of pair) {
      const isDrink = p.category !== "bakery" && p.category !== "toasties";
      addItem({
        productSlug: p.slug,
        productName: p.name,
        imageUrl: p.imageUrl,
        sizeLabel: isDrink ? "Oʻrta (350 ml) · Kombo" : `${p.volume} · Kombo`,
        volumeLabel: isDrink ? "350 ml" : p.volume,
        addons: [],
        unitPriceUzs: Math.round((p.priceUzs * ratio) / 100) * 100,
        quantity: 1,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <section aria-labelledby="moments-heading" className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-body text-label-sm font-bold uppercase tracking-widest text-[#8C3447]">
            Kun boʻyi Costa
          </span>
          <h2 id="moments-heading" className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#6B1831]">
            Har bir lahza uchun mukammal juftlik
          </h2>
          <p className="font-body text-body-md text-[#5C5C5C]">
            Vaqtni tanlang — baristalarimiz tavsiya qilgan komboni 10% chegirma bilan oling
          </p>
        </div>

        <div className="inline-flex p-1.5 rounded-full bg-[#F4F3EF] border border-[#E6E1DC] self-start md:self-auto">
          {MOMENTS.map((m) => {
            const on = m.id === active;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActive(m.id)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-body text-label-lg font-semibold transition-colors ${
                  on ? "text-white" : "text-[#6B1831] hover:text-[#4D0929]"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="moment-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#6B1831]"
                  />
                )}
                <span className="relative z-10 material-symbols-outlined text-[18px]" aria-hidden="true">
                  {m.icon}
                </span>
                <span className="relative z-10">{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={moment.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          className={`rounded-3xl bg-gradient-to-br ${moment.bg} border border-[#E6E1DC] p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center`}
        >
          {/* Text */}
          <div className="lg:col-span-5 flex flex-col gap-3 items-start">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 font-mono text-label-sm text-[#6B1831]">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">schedule</span>
              {moment.time}
            </span>
            <h3 className="font-headline text-[26px] md:text-[32px] leading-tight font-bold text-[#6B1831]">
              {moment.title}
            </h3>
            <p className="font-body text-body-lg text-[#3E2E31]">{moment.text}</p>

            <div className="flex items-end gap-3 pt-2">
              <span className="font-mono text-[28px] font-bold tabular-nums text-[#6B1831]">
                {formatUZS(combo)}
              </span>
              <span className="font-mono text-body-md tabular-nums text-[#5C5C5C] line-through mb-1.5">
                {formatUZS(full)}
              </span>
              <span className="mb-1.5 rounded-full bg-[#408336] text-white px-2 py-0.5 font-body text-[11px] font-bold">
                −10%
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={addCombo}
              className={`mt-1 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-body text-label-lg font-bold text-white shadow-sm transition-colors ${
                added ? "bg-[#408336]" : "bg-[#6B1831] hover:bg-[#4D0929]"
              }`}
            >
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                {added ? "check_circle" : "shopping_bag"}
              </span>
              {added ? "Kombo savatda!" : "Komboni savatga qoʻshish"}
            </motion.button>
          </div>

          {/* Pair visuals */}
          <div className="lg:col-span-7 relative grid grid-cols-2 gap-4">
            {pair.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20, rotate: i === 0 ? -3 : 3 }}
                animate={{ opacity: 1, y: 0, rotate: i === 0 ? -2 : 2 }}
                whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: i * 0.08 }}
                className="rounded-2xl bg-white p-2.5 shadow-[0_18px_40px_-18px_rgba(107,24,49,0.35)]"
              >
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#F4F3EF]">
                  <Image src={p.imageUrl} alt={p.name} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
                </div>
                <div className="px-1.5 pt-2.5 pb-1 flex items-center justify-between gap-2">
                  <p className="font-headline text-label-lg md:text-title-md font-bold text-[#6B1831] truncate">{p.name}</p>
                  <p className="font-mono text-label-sm tabular-nums text-[#5C5C5C] shrink-0">{formatUZS(p.priceUzs)}</p>
                </div>
              </motion.div>
            ))}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#6B1831] text-white inline-flex items-center justify-center font-headline text-[22px] font-bold shadow-lg ring-4 ring-white"
            >
              +
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
