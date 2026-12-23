"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/db/schema";
import {
  DRINK_ADDONS,
  DRINK_SIZES,
  MILK_OPTIONS,
  formatUZS,
} from "@/lib/format";
import { useCart } from "./CartContext";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const isDrink =
    product.category !== "bakery" && product.category !== "toasties";

  const [selectedSizeIdx, setSelectedSizeIdx] = useState(1); // default Oʻrta
  const [selectedMilkId, setSelectedMilkId] = useState("classic");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const activeSize = isDrink
    ? DRINK_SIZES[selectedSizeIdx]
    : { label: "Standart", volume: product.volume, deltaUzs: 0 };

  const activeMilk = isDrink
    ? MILK_OPTIONS.find((m) => m.id === selectedMilkId) || MILK_OPTIONS[0]
    : null;

  const addonSum = selectedAddons.reduce((sum, name) => {
    const found = DRINK_ADDONS.find((a) => a.name === name);
    return sum + (found ? found.priceUzs : 0);
  }, 0);

  const milkPrice = activeMilk ? activeMilk.priceUzs : 0;
  const unitPriceUzs = Math.max(
    0,
    product.priceUzs + activeSize.deltaUzs + milkPrice + addonSum
  );
  const totalPriceUzs = unitPriceUzs * qty;

  const toggleAddon = (name: string) => {
    setSelectedAddons((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const handleAdd = () => {
    const combinedAddons = [
      ...(activeMilk && activeMilk.id !== "classic" ? [activeMilk.name] : []),
      ...selectedAddons,
    ];
    addItem({
      productSlug: product.slug,
      productName: product.name,
      imageUrl: product.imageUrl,
      sizeLabel: isDrink
        ? `${activeSize.label} (${activeSize.volume})`
        : product.volume,
      volumeLabel: activeSize.volume,
      addons: combinedAddons,
      unitPriceUzs,
      quantity: qty,
    });
    setAdded(true);
  };

  return (
    <main className="flex-1 w-full max-w-2xl mx-auto px-page-margin md:px-gutter-lg py-gutter-lg md:py-10 pb-24 md:pb-14">
      <div className="mb-4">
        <Link
          href="/menu"
          className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-[#6B1831] hover:underline transition-colors"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
          <span>Menyuga qaytish</span>
        </Link>
      </div>

      <div className="flex flex-col gap-6">
        {/* Top Product Photo & Quality Strip (Always on Top in Mobile & Desktop) */}
        <div className="flex flex-col gap-3">
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
            className="relative w-full aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden border border-[#EAE2DC] bg-[#F4F3EF] shadow-[0_20px_45px_-18px_rgba(107,24,49,0.22)]"
          >
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover"
            />
            {product.category === "winter" && (
              <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-[#6B1831]/95 backdrop-blur-md text-white px-3 py-1 font-body text-label-sm font-bold uppercase tracking-wider shadow-sm">
                ❄ Qishki xit
              </span>
            )}
          </motion.div>

          <div className="rounded-2xl bg-[#FAF6F2] border border-[#EAE2DC] px-4 py-3 flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-[#F2E2DA] text-[#6B1831] inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                verified
              </span>
            </span>
            <div className="leading-tight">
              <p className="font-body text-label-sm font-bold text-[#6B1831]">
                Mocha Italia sifati
              </p>
              <p className="font-body text-[11px] text-[#5C5C5C]">
                10–15 daqiqada yangi tayyorlanadi
              </p>
            </div>
          </div>
        </div>

        {/* Below Image: Title, Customization & Add to Cart */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-start justify-between gap-gutter-md">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#6B1831]">
                {product.name}
              </h1>
              <span className="font-mono text-title-lg tabular-nums text-[#6B1831] font-bold whitespace-nowrap bg-[#F2E2DA] px-3.5 py-1 rounded-full">
                {formatUZS(unitPriceUzs)}
              </span>
            </div>
            <p className="font-body text-body-lg text-[#5C5C5C] text-pretty">
              {product.description}
            </p>
          </div>

          {isDrink && (
            <section aria-labelledby="size-label" className="flex flex-col gap-2.5">
              <h2 id="size-label" className="font-headline text-title-md text-[#6B1831]">
                Hajmini tanlang
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {DRINK_SIZES.map((size, idx) => {
                  const isSel = selectedSizeIdx === idx;
                  const sizePrice = product.priceUzs + size.deltaUzs;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSizeIdx(idx)}
                      aria-pressed={isSel}
                      className={`relative flex flex-col items-center gap-0.5 rounded-2xl p-3.5 transition-colors duration-150 ${
                        isSel
                          ? "text-[#6B1831]"
                          : "bg-white border border-[#EAE2DC] text-[#222322] hover:border-[#6B1831]/40"
                      }`}
                    >
                      {isSel && (
                        <motion.span
                          layoutId="size-selector-border"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-2xl bg-[#F2E2DA] border-2 border-[#6B1831]"
                        />
                      )}
                      <span className="relative z-10 font-headline text-label-lg font-bold">
                        {size.label}
                      </span>
                      <span className="relative z-10 font-body text-label-sm text-[#5C5C5C]">
                        {size.volume}
                      </span>
                      <span className="relative z-10 font-mono text-label-sm font-bold tabular-nums text-[#6B1831] mt-0.5">
                        {sizePrice.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} soʻm
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {isDrink && (
            <section aria-labelledby="milk-label" className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <h2 id="milk-label" className="font-headline text-title-md text-[#6B1831]">
                  Sut turini tanlang
                </h2>
                <span className="font-body text-label-sm text-[#8C3447]">
                  {activeMilk?.name}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {MILK_OPTIONS.map((milk) => {
                  const isSel = selectedMilkId === milk.id;
                  return (
                    <motion.button
                      key={milk.id}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setSelectedMilkId(milk.id)}
                      aria-pressed={isSel}
                      className={`relative text-left rounded-2xl p-3 border transition-all duration-150 flex flex-col justify-between gap-1.5 ${
                        isSel
                          ? "bg-[#6B1831] border-[#6B1831] text-white shadow-sm"
                          : "bg-white border-[#EAE2DC] text-[#222322] hover:border-[#6B1831]/40 hover:bg-[#FAF6F2]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={`font-body text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                            isSel
                              ? "bg-white/20 text-white"
                              : "bg-[#F2E2DA] text-[#6B1831]"
                          }`}
                        >
                          {milk.tag}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full inline-flex items-center justify-center ${
                            isSel
                              ? "bg-white text-[#6B1831]"
                              : "border border-[#CDCDCD]"
                          }`}
                        >
                          {isSel && (
                            <span
                              className="material-symbols-outlined text-[14px] font-bold"
                              aria-hidden="true"
                            >
                              check
                            </span>
                          )}
                        </span>
                      </div>
                      <div>
                        <p
                          className={`font-headline text-label-lg font-bold leading-tight ${
                            isSel ? "text-white" : "text-[#6B1831]"
                          }`}
                        >
                          {milk.name}
                        </p>
                        <p
                          className={`font-mono text-label-sm tabular-nums mt-0.5 ${
                            isSel ? "text-[#F2E2DA]" : "text-[#5C5C5C]"
                          }`}
                        >
                          {milk.priceUzs === 0 ? "Asosiy" : `+${formatUZS(milk.priceUzs)}`}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          )}

          {isDrink && (
            <section aria-labelledby="addons-label" className="flex flex-col gap-2.5">
              <h2 id="addons-label" className="font-headline text-title-md text-[#6B1831]">
                Qoʻshimcha sirop va shotlar (ixtiyoriy)
              </h2>
              <div className="flex flex-col gap-2">
                {DRINK_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.name);
                  return (
                    <motion.button
                      key={addon.id}
                      whileTap={{ scale: 0.99 }}
                      type="button"
                      onClick={() => toggleAddon(addon.name)}
                      aria-pressed={checked}
                      className={`w-full flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-150 ${
                        checked
                          ? "bg-[#F2E2DA]/80 border-[#6B1831] shadow-2xs"
                          : "bg-white border-[#EAE2DC] hover:border-[#6B1831]/40 hover:bg-[#FAF6F2]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`w-8 h-8 rounded-xl inline-flex items-center justify-center transition-colors ${
                            checked
                              ? "bg-[#6B1831] text-white"
                              : "bg-[#F4F3EF] text-[#6B1831]"
                          }`}
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            aria-hidden="true"
                          >
                            {addon.icon}
                          </span>
                        </span>
                        <span className="font-body text-body-md font-semibold text-[#222322]">
                          {addon.name}
                        </span>
                      </span>

                      <span className="flex items-center gap-3">
                        <span className="font-mono text-label-sm font-semibold tabular-nums text-[#6B1831]">
                          +{formatUZS(addon.priceUzs)}
                        </span>
                        <span
                          className={`w-6 h-6 rounded-full inline-flex items-center justify-center transition-colors ${
                            checked
                              ? "bg-[#6B1831] text-white"
                              : "border-2 border-[#CDCDCD] bg-white"
                          }`}
                        >
                          {checked && (
                            <span
                              className="material-symbols-outlined text-[15px]"
                              aria-hidden="true"
                            >
                              check
                            </span>
                          )}
                        </span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Quantity & Add to order */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-2">
            <div className="inline-flex items-center justify-between sm:justify-start gap-gutter-md rounded-full bg-white border border-[#EAE2DC] px-gutter-sm py-1.5 shadow-2xs">
              <motion.button
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Miqdorni kamaytirish"
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#6B1831] hover:bg-[#F2E2DA] transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  remove
                </span>
              </motion.button>
              <span className="font-mono text-title-md tabular-nums text-[#222322] font-bold min-w-6 text-center">
                {qty}
              </span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Miqdorni oshirish"
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#6B1831] hover:bg-[#F2E2DA] transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
              </motion.button>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-gutter-sm rounded-full bg-[#6B1831] text-white px-gutter-lg py-3.5 font-body text-label-lg font-bold transition-colors duration-150 hover:bg-[#4D0929] shadow-sm"
            >
              <span>Savatga qoʻshish</span>
              <span className="font-mono text-label-lg tabular-nums">
                · {formatUZS(totalPriceUzs)}
              </span>
            </motion.button>
          </div>

          <AnimatePresence>
            {added && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                role="status"
                className="rounded-2xl bg-[#E7F4E4] border border-[#408336]/25 text-[#1F4E19] px-gutter-md py-3 flex items-center justify-between gap-gutter-sm"
              >
                <span className="font-body text-body-md font-semibold">
                  Savatga qoʻshildi!
                </span>
                <Link href="/cart" className="font-body text-label-lg font-bold underline">
                  Savatni koʻrish →
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
