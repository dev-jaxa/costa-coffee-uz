"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Branch, Product } from "@/db/schema";
import { DayMoments } from "./DayMoments";
import { HeroShowcase } from "./HeroShowcase";
import { FadeInUp, StaggerItem } from "./MotionPrimitives";
import { ProductCard } from "./ProductCard";

const HOME_TABS = [
  { id: "featured", label: "🔥 Eng sara xitlar" },
  { id: "winter", label: "❄️ Qishki kolleksiya" },
  { id: "coffee", label: "☕ Klassik qahvalar" },
  { id: "food", label: "🥐 Toust va Pishiriqlar" },
];

const SHOWCASE_SLUGS = [
  "gingerbread-latte",
  "black-forest-hot-chocolate",
  "iced-matcha-latte",
  "flat-white",
  "cheese-tomato-toastie",
  "pain-au-chocolat",
];

export function HomeClient({
  allProducts,
  branchList,
}: {
  allProducts: Product[];
  branchList: Branch[];
}) {
  const [activeTab, setActiveTab] = useState("featured");

  const showcaseItems = useMemo(() => {
    const picked = SHOWCASE_SLUGS.map((s) =>
      allProducts.find((p) => p.slug === s)
    ).filter((p): p is Product => Boolean(p));
    return picked.length > 0 ? picked : allProducts.slice(0, 6);
  }, [allProducts]);

  const displayedProducts = useMemo(() => {
    if (activeTab === "featured") {
      return allProducts.filter((p) => p.featured).slice(0, 12);
    }
    if (activeTab === "winter") {
      return allProducts
        .filter(
          (p) => p.category === "winter" || p.slug === "festive-spice-muffin"
        )
        .slice(0, 8);
    }
    if (activeTab === "coffee") {
      return allProducts
        .filter((p) => p.category === "hot" || p.category === "iced")
        .slice(0, 8);
    }
    return allProducts
      .filter((p) => p.category === "toasties" || p.category === "bakery")
      .slice(0, 8);
  }, [allProducts, activeTab]);

  return (
    <main className="flex-1 w-full flex flex-col bg-white">
      {/* 1. Winter Hero with Auto-Rotating Stacked Product Cards */}
      <section
        aria-labelledby="hero-heading"
        className="relative w-full bg-gradient-to-br from-[#6B1831] via-[#530E24] to-[#32001E] text-white overflow-hidden"
      >
        {/* Ambient winter radial highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#B82956]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-10 w-[440px] h-[440px] rounded-full bg-[#F2E2DA]/10 blur-3xl"
        />

        <div className="max-w-screen-2xl mx-auto px-page-margin md:px-gutter-xl pt-10 pb-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <motion.span
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/12 backdrop-blur-md border border-white/20 px-4 py-1.5 font-body text-label-sm font-semibold text-[#F2E2DA]"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="material-symbols-outlined text-[16px]"
                aria-hidden="true"
              >
                ac_unit
              </motion.span>
              <span>Qishki Mocha Italia mavsumi · Toshkent</span>
            </motion.span>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.2, 0, 0, 1] }}
              className="font-headline text-[34px] leading-[40px] md:text-[50px] md:leading-[56px] font-bold tracking-tight text-white text-balance"
            >
              Har bir finjonda haqiqiy qahva va qishki iliqlik
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.2, 0, 0, 1] }}
              className="font-body text-body-lg md:text-[18px] md:leading-[27px] text-[#F2E2DA]/95 max-w-xl"
            >
              Zanjabilli qishki lattedan tortib issiq pishloqli toust va yangi pishirilgan fransuz kruassanlarigacha — onlayn buyurtma bering va 10 daqiqada navbatsiz olib keting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#6B1831] px-8 py-3.5 font-headline text-title-md font-bold hover:bg-[#F2E2DA] transition-colors shadow-lg"
                >
                  <span>Toʻliq menyuni koʻrish</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/locations"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white px-7 py-3.5 font-body text-label-lg font-semibold hover:bg-white/20 transition-colors"
                >
                  <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                    location_on
                  </span>
                  <span>Kafelarni topish</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-4 border-t border-white/15 w-full max-w-lg">
              <div>
                <p className="font-headline text-[22px] md:text-[26px] font-bold text-white">
                  40+
                </p>
                <p className="font-body text-label-sm text-[#F2E2DA]/85">
                  Ichimlik va yegulik
                </p>
              </div>
              <div>
                <p className="font-headline text-[22px] md:text-[26px] font-bold text-white">
                  10–15 daq
                </p>
                <p className="font-body text-label-sm text-[#F2E2DA]/85">
                  Kafeda tayyor
                </p>
              </div>
              <div>
                <p className="font-headline text-[22px] md:text-[26px] font-bold text-white">
                  Payme · Click
                </p>
                <p className="font-body text-label-sm text-[#F2E2DA]/85">
                  Qulay toʻlov turlari
                </p>
              </div>
            </div>
          </div>

          {/* Right Auto-Rotating Hero Product Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-6"
          >
            <HeroShowcase items={showcaseItems} />
          </motion.div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="w-full max-w-screen-2xl mx-auto px-page-margin md:px-gutter-xl py-12 md:py-16 flex flex-col gap-16">
        {/* 2. Expanded Interactive Bestsellers Showcase (12 items + Category Tabs) */}
        <section aria-labelledby="featured-heading" className="flex flex-col gap-gutter-lg">
          <FadeInUp>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E6E1DC] pb-5">
              <div>
                <span className="font-body text-label-sm font-bold uppercase tracking-widest text-[#8C3447]">
                  Costa Menyu Vitrina
                </span>
                <h2
                  id="featured-heading"
                  className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#6B1831] mt-0.5"
                >
                  Eng sevimli tanlovlarimiz
                </h2>
                <p className="font-body text-body-md text-[#5C5C5C]">
                  Bir tugma bilan savatga qoʻshing yoki oʻz didingizga mos hajm va sutni tanlang
                </p>
              </div>

              {/* Interactive Homepage Showcase Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {HOME_TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative shrink-0 rounded-full px-4 py-2 font-body text-label-lg font-semibold transition-colors ${
                        active
                          ? "text-white"
                          : "bg-[#F4F3EF] text-[#6B1831] hover:bg-[#F2E2DA]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="home-showcase-tab"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#6B1831]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </FadeInUp>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 items-stretch"
            >
              {displayedProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center pt-2">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#6B1831] text-[#6B1831] px-8 py-3 font-body text-label-lg font-bold hover:bg-[#6B1831] hover:text-white transition-colors"
            >
              <span>Barcha 40 ta mahsulotni koʻrish</span>
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </section>

        {/* 3. Interactive Time-of-Day Combo Pairings (Replaces old 16-years story & Costa Club) */}
        <FadeInUp>
          <DayMoments products={allProducts} />
        </FadeInUp>

        {/* 4. Fast Ordering & Customization Experience Strip */}
        <FadeInUp>
          <section
            aria-label="Buyurtma qulayliklari"
            className="rounded-3xl bg-gradient-to-r from-[#6B1831] to-[#4D0929] text-white p-7 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 shadow-md"
          >
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-white/12 text-[#F2E2DA] inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  tune
                </span>
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-lg font-bold text-white">
                  Taʼmni oʻzingiz sozlang
                </h3>
                <p className="font-body text-body-md text-[#F2E2DA]/85">
                  Suli suti, karamel siropi yoki qoʻshimcha espresso shot — har bir finjon sizning didingiz boʻyicha.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-white/12 text-[#F2E2DA] inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  storefront
                </span>
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-lg font-bold text-white">
                  Navbatsiz olib ketish
                </h3>
                <p className="font-body text-body-md text-[#F2E2DA]/85">
                  Yoʻlda buyurtma bering — kafega kelganingizda qahvangiz issiqqina tayyor turadi.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-white/12 text-[#F2E2DA] inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  delivery_dining
                </span>
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-lg font-bold text-white">
                  Toshkent boʻylab yetkazish
                </h3>
                <p className="font-body text-body-md text-[#F2E2DA]/85">
                  Uydan yoki ofisdan chiqmasdan 30–40 daqiqada issiq qahva va yangi pishiriqlarni qabul qiling.
                </p>
              </div>
            </div>
          </section>
        </FadeInUp>

        {/* 5. Locations Section */}
        <FadeInUp>
          <section
            aria-labelledby="locations-heading"
            className="bg-[#F4F3EF] border border-[#E6E1DC] rounded-3xl p-6 md:p-10 flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm">
              <div>
                <h2
                  id="locations-heading"
                  className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#6B1831]"
                >
                  Yaqin atrofdagi kafelarimiz
                </h2>
                <p className="font-body text-body-md text-[#5C5C5C]">
                  Onlayn buyurtma bering va navbatsiz olib keting
                </p>
              </div>
              <Link
                href="/locations"
                className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-[#6B1831] font-bold hover:underline self-start md:self-auto"
              >
                <span>Barcha manzillar</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg">
              {branchList.map((branch) => (
                <StaggerItem key={branch.slug}>
                  <Link href={`/locations?branch=${branch.slug}`} className="block h-full">
                    <article className="bg-white border border-[#E6E1DC] rounded-2xl p-gutter-md flex flex-col justify-between gap-gutter-sm h-full hover:border-[#6B1831] hover:shadow-md transition-all duration-200">
                      <header className="flex items-start justify-between gap-gutter-sm">
                        <div>
                          <h3 className="font-headline text-title-lg text-[#6B1831]">
                            {branch.name}
                          </h3>
                          <p className="font-body text-body-md text-[#5C5C5C]">
                            {branch.address}
                          </p>
                        </div>
                        <span
                          className="material-symbols-outlined text-[#6B1831] text-title-lg shrink-0"
                          aria-hidden="true"
                        >
                          location_on
                        </span>
                      </header>
                      <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-[#E6E1DC]">
                        <span className="font-mono text-label-sm text-[#5C5C5C] tabular-nums">
                          {branch.hours}
                        </span>
                        <span className="font-body text-label-sm text-[#408336] font-semibold">
                          {branch.badgeText}
                        </span>
                      </div>
                    </article>
                  </Link>
                </StaggerItem>
              ))}
            </div>
          </section>
        </FadeInUp>
      </div>
    </main>
  );
}
