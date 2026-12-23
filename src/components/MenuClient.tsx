"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/db/schema";
import { ProductCard } from "./ProductCard";

interface CategoryDef {
  id: string;
  label: string;
  icon: string;
}

const DRINK_CATS: CategoryDef[] = [
  { id: "all", label: "Barchasi", icon: "apps" },
  { id: "winter", label: "Qishki maxsus", icon: "ac_unit" },
  { id: "hot", label: "Issiq qahva", icon: "coffee" },
  { id: "tea", label: "Choy va Shokolad", icon: "emoji_food_beverage" },
  { id: "iced", label: "Muzli ichimliklar", icon: "local_cafe" },
  { id: "frappe", label: "Frappé va Kuler", icon: "icecream" },
];

const FOOD_CATS: CategoryDef[] = [
  { id: "toasties", label: "Toust va Panini", icon: "lunch_dining" },
  { id: "bakery", label: "Pishiriqlar", icon: "bakery_dining" },
];

const ALL_CATS = [...DRINK_CATS, ...FOOD_CATS];

export function MenuClient({ products }: { products: Product[] }) {
  const [activeCat, setActiveCat] = useState("all");
  const [activeTag, setActiveTag] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = activeCat === "all" || p.category === activeCat;
      const tags = p.tags.split(" ").filter(Boolean);
      const matchTag = !activeTag || tags.includes(activeTag);
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCat && matchTag && matchSearch;
    });
  }, [products, activeCat, activeTag, searchQuery]);

  const drinkItems = filteredProducts.filter((p) =>
    ["winter", "hot", "tea", "iced", "frappe"].includes(p.category)
  );
  const foodItems = filteredProducts.filter((p) =>
    ["toasties", "bakery"].includes(p.category)
  );

  return (
    <main className="flex-1 w-full bg-[#FCFBF9] flex flex-col">
      {/* Clean Editorial Menu Banner (No clunky split box!) */}
      <section className="relative w-full bg-gradient-to-b from-[#F2E2DA] to-[#FAF4EF] border-b border-[#EAE2DC] overflow-hidden">
        {/* Subtle decorative coffee rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full border-[28px] border-[#6B1831]/[0.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-24 -bottom-20 w-52 h-52 rounded-full border-[20px] border-[#6B1831]/[0.04]"
        />

        <div className="max-w-screen-2xl mx-auto px-page-margin md:px-gutter-xl pt-7 pb-8 md:pt-10 md:pb-10 flex flex-col gap-5 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-body text-label-sm text-[#8C3447]">
                <Link href="/" className="hover:underline">
                  Bosh sahifa
                </Link>
                <span>/</span>
                <span className="font-semibold text-[#6B1831]">Menyu</span>
              </nav>
              <h1 className="font-headline text-display-lg-mobile md:text-[42px] md:leading-[48px] text-[#6B1831] font-bold">
                Bizning menyu
              </h1>
              <p className="font-body text-body-md md:text-body-lg text-[#4A3B3E] max-w-2xl">
                Mocha Italia donalaridan tayyorlangan klassik va qishki ichimliklar, issiq italyan paninilari hamda yangi pishirilgan shirinliklar.
              </p>
            </div>

            {/* Menu Highlight Pills */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-[#E6DCD5] px-3.5 py-1.5 font-body text-label-sm font-semibold text-[#6B1831]">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  local_cafe
                </span>
                {products.length} xil tanlov
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-[#E6DCD5] px-3.5 py-1.5 font-body text-label-sm font-semibold text-[#408336]">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  schedule
                </span>
                10–15 daqiqada tayyor
              </span>
            </div>
          </div>

          {/* Integrated Floating Search & Dietary Filter Bar */}
          <div className="bg-white rounded-2xl border border-[#E6DDD6] shadow-[0_8px_24px_-12px_rgba(107,24,49,0.12)] p-2.5 md:p-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <label className="block flex-1">
              <span className="sr-only">Mahsulot qidirish</span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-3.5 text-[#8C3447] text-[20px] pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ichimlik yoki yegulik qidiring (masalan: Latte, Panini, Mafin)..."
                  className="w-full rounded-xl bg-[#FAF7F4] border border-transparent pl-10 pr-4 py-2.5 font-body text-body-md text-[#222322] placeholder:text-[#7A6B6E] focus:bg-white focus:border-[#6B1831]/40 outline-none transition-all"
                />
              </div>
            </label>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveTag((prev) =>
                    prev === "dairy-free" ? "" : "dairy-free"
                  )
                }
                aria-pressed={activeTag === "dairy-free"}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-body text-label-sm font-semibold transition-all ${
                  activeTag === "dairy-free"
                    ? "bg-[#6B1831] text-white border-[#6B1831] shadow-xs"
                    : "bg-[#FAF7F4] text-[#6B1831] border-[#EAE2DC] hover:border-[#6B1831]"
                }`}
              >
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  eco
                </span>
                <span>Oʻsimlik suti bilan</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveTag((prev) => (prev === "iced" ? "" : "iced"))
                }
                aria-pressed={activeTag === "iced"}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-body text-label-sm font-semibold transition-all ${
                  activeTag === "iced"
                    ? "bg-[#6B1831] text-white border-[#6B1831] shadow-xs"
                    : "bg-[#FAF7F4] text-[#6B1831] border-[#EAE2DC] hover:border-[#6B1831]"
                }`}
              >
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  ac_unit
                </span>
                <span>Muzli</span>
              </button>

              {(activeCat !== "all" || activeTag || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCat("all");
                    setActiveTag("");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-2 font-body text-label-sm font-semibold text-[#8C3447] hover:bg-[#F2E2DA]/50 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    restart_alt
                  </span>
                  <span>Tozalash</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Menu Body: Refined Sidebar + Product Sections */}
      <div className="w-full max-w-screen-2xl mx-auto px-page-margin md:px-gutter-xl py-8 md:py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Desktop Sticky Sidebar Card */}
          <aside className="hidden lg:flex w-[272px] shrink-0 sticky top-24 flex-col gap-5 bg-white border border-[#EAE3DC] rounded-2xl p-4 shadow-[0_4px_20px_-10px_rgba(107,24,49,0.08)]">
            <div className="flex flex-col gap-1.5">
              <span className="px-3 font-body text-[11px] font-bold uppercase tracking-widest text-[#8C3447]">
                Ichimliklar
              </span>
              <ul className="flex flex-col gap-1">
                {DRINK_CATS.map((cat) => {
                  const active = activeCat === cat.id;
                  return (
                    <li key={cat.id}>
                      <button
                        type="button"
                        onClick={() => setActiveCat(cat.id)}
                        className={`relative w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl font-body text-body-md transition-colors ${
                          active
                            ? "text-white font-semibold"
                            : "text-[#222322] hover:bg-[#FAF5F0]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="menu-sidebar-active-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-xl bg-[#6B1831]"
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-2.5">
                          <span
                            className={`material-symbols-outlined text-[19px] ${
                              active ? "text-white" : "text-[#6B1831]"
                            }`}
                            aria-hidden="true"
                          >
                            {cat.icon}
                          </span>
                          <span>{cat.label}</span>
                        </span>
                        <span
                          className={`relative z-10 font-mono text-label-sm px-2 py-0.5 rounded-full ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-[#F4EFEA] text-[#6B1831]"
                          }`}
                        >
                          {categoryCounts[cat.id] || 0}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-[#EFE9E3] pt-4 flex flex-col gap-1.5">
              <span className="px-3 font-body text-[11px] font-bold uppercase tracking-widest text-[#8C3447]">
                Yeguliklar
              </span>
              <ul className="flex flex-col gap-1">
                {FOOD_CATS.map((cat) => {
                  const active = activeCat === cat.id;
                  return (
                    <li key={cat.id}>
                      <button
                        type="button"
                        onClick={() => setActiveCat(cat.id)}
                        className={`relative w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl font-body text-body-md transition-colors ${
                          active
                            ? "text-white font-semibold"
                            : "text-[#222322] hover:bg-[#FAF5F0]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="menu-sidebar-active-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-xl bg-[#6B1831]"
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-2.5">
                          <span
                            className={`material-symbols-outlined text-[19px] ${
                              active ? "text-white" : "text-[#6B1831]"
                            }`}
                            aria-hidden="true"
                          >
                            {cat.icon}
                          </span>
                          <span>{cat.label}</span>
                        </span>
                        <span
                          className={`relative z-10 font-mono text-label-sm px-2 py-0.5 rounded-full ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-[#F4EFEA] text-[#6B1831]"
                          }`}
                        >
                          {categoryCounts[cat.id] || 0}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Right Content: Mobile Pills + Product Grids */}
          <div className="flex-1 min-w-0 w-full flex flex-col gap-6">
            {/* Mobile/Tablet Category Pills */}
            <nav
              aria-label="Menyu kategoriyalari"
              className="flex lg:hidden items-center gap-2 overflow-x-auto pb-1"
            >
              {ALL_CATS.map((cat) => {
                const isSelected = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(cat.id)}
                    className={`relative shrink-0 inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-body text-label-lg transition-colors ${
                      isSelected
                        ? "text-white border-transparent"
                        : "bg-white text-[#6B1831] border-[#E0D6CE] hover:border-[#6B1831]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="menu-mobile-cat-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#6B1831]"
                      />
                    )}
                    <span className="relative z-10 material-symbols-outlined text-[17px]" aria-hidden="true">
                      {cat.icon}
                    </span>
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </nav>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCat}-${activeTag}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                className="flex flex-col gap-10"
              >
                {/* Drinks Section */}
                {drinkItems.length > 0 && (
                  <section aria-label="Ichimliklar" className="flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-[#EAE3DC] pb-2.5">
                      <h2 className="font-headline text-headline-md text-[#6B1831] font-bold">
                        Ichimliklar
                      </h2>
                      <span className="font-body text-label-sm text-[#5C5C5C]">
                        {drinkItems.length} ta mahsulot
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4 md:gap-6 items-stretch">
                      {drinkItems.map((product) => (
                        <ProductCard key={product.slug} product={product} />
                      ))}
                    </div>
                  </section>
                )}

                {/* Food Section */}
                {foodItems.length > 0 && (
                  <section aria-label="Yeguliklar" className="flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-[#EAE3DC] pb-2.5">
                      <h2 className="font-headline text-headline-md text-[#6B1831] font-bold">
                        Toustlar va Pishiriqlar
                      </h2>
                      <span className="font-body text-label-sm text-[#5C5C5C]">
                        {foodItems.length} ta mahsulot
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4 md:gap-6 items-stretch">
                      {foodItems.map((product) => (
                        <ProductCard key={product.slug} product={product} />
                      ))}
                    </div>
                  </section>
                )}

                {filteredProducts.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-[#EAE3DC] rounded-2xl p-12 text-center flex flex-col items-center gap-3"
                  >
                    <span className="material-symbols-outlined text-[#6B1831] text-[40px]" aria-hidden="true">
                      search_off
                    </span>
                    <p className="font-headline text-title-lg text-[#6B1831]">
                      Qidiruv boʻyicha mahsulot topilmadi
                    </p>
                    <p className="font-body text-body-md text-[#5C5C5C]">
                      Boshqa soʻz bilan qidirib koʻring yoki filtrlarni tozalang.
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
