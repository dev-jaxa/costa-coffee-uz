"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import type { Branch } from "@/db/schema";
import { useCart } from "./CartContext";
import { FadeInUp } from "./MotionPrimitives";

export function LocationsClient({ branches }: { branches: Branch[] }) {
  const { selectedBranch, setSelectedBranch } = useCart();
  const [activeSlug, setActiveSlug] = useState(
    branches.find((b) => b.name === selectedBranch)?.slug || branches[0]?.slug || ""
  );

  const activeBranch =
    branches.find((b) => b.slug === activeSlug) || branches[0];

  const handleSelect = (branch: Branch) => {
    setActiveSlug(branch.slug);
    setSelectedBranch(branch.name);
  };

  return (
    <main className="flex-1 w-full max-w-screen-2xl mx-auto px-page-margin md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
      <FadeInUp>
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Kafelarimiz
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Ish vaqti, manzil va xarita joylashuvi (namuna filiallar)
          </p>
        </div>
      </FadeInUp>

      {/* Cafe Interior Banner */}
      <FadeInUp delay={0.05}>
        <section className="relative overflow-hidden rounded-xl border border-light-outline-variant h-48 md:h-72 bg-light-surface-container">
          <Image
            src="/images/cafe-interior.png"
            alt="Costa Coffee kafesi ichki koʻrinishi"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />
        </section>
      </FadeInUp>

      {/* Map Placeholder + Branch Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <section
          aria-label="Xarita koʻrinishi"
          className="lg:col-span-6 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Toshkent xaritasi (namuna)
            </h2>
            <span className="font-body text-label-sm text-light-on-surface-variant">
              {branches.length} ta filial
            </span>
          </div>

          <div className="relative w-full h-64 md:h-80 rounded-lg bg-light-surface-container border border-light-outline-variant flex flex-col items-center justify-center gap-gutter-sm p-gutter-md text-center">
            <motion.span
              key={activeBranch?.slug}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="material-symbols-outlined text-display-lg-mobile text-light-primary"
              style={{ fontSize: "40px" }}
              aria-hidden="true"
            >
              map
            </motion.span>
            <p className="font-headline text-title-md text-light-on-surface">
              Interaktiv xarita joyi
            </p>
            {activeBranch && (
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                Tanlangan filial: {activeBranch.name} · {activeBranch.hours}
              </p>
            )}
          </div>
        </section>

        <section aria-label="Filiallar roʻyxati" className="lg:col-span-6 flex flex-col gap-gutter-md">
          {branches.map((branch) => {
            const isSelected = branch.slug === activeSlug;
            return (
              <motion.article
                key={branch.slug}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleSelect(branch)}
                className={`rounded-lg p-gutter-md flex flex-col gap-gutter-sm cursor-pointer transition-colors duration-150 ${
                  isSelected
                    ? "bg-light-surface-container-lowest border-2 border-light-primary shadow-sm"
                    : "bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low"
                }`}
              >
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {branch.name}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {branch.address}
                    </p>
                  </div>
                  <span
                    className={`material-symbols-outlined text-title-lg ${
                      isSelected ? "text-[#6B1831]" : "text-light-on-surface-variant"
                    }`}
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                </header>
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    Har kuni: {branch.hours}
                  </span>
                  <span className="font-body text-label-sm text-light-tertiary">
                    {branch.features}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
