"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { formatUZS } from "@/lib/format";
import { useCart } from "./CartContext";
import { FadeInUp } from "./MotionPrimitives";

export function CartClient() {
  const {
    items,
    fulfillmentMode,
    selectedBranch,
    subtotalUzs,
    deliveryFeeUzs,
    grandTotalUzs,
    setFulfillmentMode,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <main className="flex-1 w-full max-w-screen-2xl mx-auto px-page-margin md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
      <FadeInUp>
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Savat
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Buyurtmangizni tekshiring va qabul qilish usulini tanlang
          </p>
        </div>
      </FadeInUp>

      {items.length === 0 ? (
        <FadeInUp>
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span
              className="material-symbols-outlined text-light-primary"
              style={{ fontSize: "48px" }}
              aria-hidden="true"
            >
              shopping_bag
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Savatingiz hozircha boʻsh
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Menyudan sevimli qahvangiz yoki pishiriqlarni tanlab buyurtma bering.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors"
            >
              Menyuni koʻrish
            </Link>
          </div>
        </FadeInUp>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
          {/* Left: Fulfillment & Items */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <section aria-label="Qabul qilish usuli" className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => setFulfillmentMode("pickup")}
                aria-pressed={fulfillmentMode === "pickup"}
                className={`relative text-left rounded-lg p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-150 ${
                  fulfillmentMode === "pickup"
                    ? "bg-light-secondary-container border-2 border-light-primary"
                    : "bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low"
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className="font-body text-title-md text-light-on-surface">
                    Olib ketish
                  </span>
                  <span
                    className={`material-symbols-outlined text-title-lg ${
                      fulfillmentMode === "pickup"
                        ? "text-light-primary"
                        : "text-light-on-surface-variant"
                    }`}
                    aria-hidden="true"
                  >
                    storefront
                  </span>
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  10–15 daqiqada tayyor · Bepul
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFulfillmentMode("delivery")}
                aria-pressed={fulfillmentMode === "delivery"}
                className={`relative text-left rounded-lg p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-150 ${
                  fulfillmentMode === "delivery"
                    ? "bg-light-secondary-container border-2 border-light-primary"
                    : "bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low"
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className="font-body text-title-md text-light-on-surface">
                    Yetkazib berish
                  </span>
                  <span
                    className={`material-symbols-outlined text-title-lg ${
                      fulfillmentMode === "delivery"
                        ? "text-light-primary"
                        : "text-light-on-surface-variant"
                    }`}
                    aria-hidden="true"
                  >
                    delivery_dining
                  </span>
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  30–40 daqiqa · 12 000 soʻm
                </span>
              </button>
            </section>

            {/* Cart Items */}
            <section aria-label="Savatdagi mahsulotlar" className="flex flex-col gap-gutter-sm">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.article
                    key={item.key}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -24, transition: { duration: 0.18 } }}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-center gap-gutter-md"
                  >
                    <div className="relative w-20 h-20 rounded-md overflow-hidden shrink-0 bg-light-surface-container">
                      <Image
                        src={item.imageUrl}
                        alt={item.productName}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                      <div className="flex items-start justify-between gap-gutter-sm">
                        <Link
                          href={`/product/${item.productSlug}`}
                          className="font-headline text-title-md text-light-on-surface hover:text-light-primary transition-colors"
                        >
                          {item.productName}
                        </Link>
                        <span className="font-mono text-mono-price tabular-nums text-[#6B1831] whitespace-nowrap">
                          {formatUZS(item.unitPriceUzs * item.quantity)}
                        </span>
                      </div>
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        {item.sizeLabel}
                        {item.addons.length > 0 ? ` · ${item.addons.join(", ")}` : ""}
                      </p>
                      <div className="flex items-center justify-between pt-gutter-xs">
                        <div className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant px-gutter-xs py-1">
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            type="button"
                            onClick={() => updateQuantity(item.key, -1)}
                            aria-label="Kamaytirish"
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              remove
                            </span>
                          </motion.button>
                          <span className="font-mono text-label-lg tabular-nums min-w-4 text-center">
                            {item.quantity}
                          </span>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            type="button"
                            onClick={() => updateQuantity(item.key, 1)}
                            aria-label="Oshirish"
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              add
                            </span>
                          </motion.button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`${item.productName} ni oʻchirish`}
                          className="font-body text-label-sm text-light-on-surface-variant hover:text-light-error transition-colors"
                        >
                          Oʻchirish
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside
            aria-label="Buyurtma xulosasi"
            className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md sticky top-24"
          >
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Buyurtma xulosasi
            </h2>

            <div className="flex flex-col gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
              <div className="flex items-center justify-between font-body text-body-md">
                <span className="text-light-on-surface-variant">Mahsulotlar</span>
                <span className="font-mono tabular-nums text-light-on-surface">
                  {formatUZS(subtotalUzs)}
                </span>
              </div>
              <div className="flex items-center justify-between font-body text-body-md">
                <span className="text-light-on-surface-variant">
                  {fulfillmentMode === "delivery"
                    ? "Yetkazib berish (Toshkent)"
                    : `Olib ketish (${selectedBranch})`}
                </span>
                <span className="font-mono tabular-nums text-light-tertiary">
                  {deliveryFeeUzs === 0 ? "Bepul" : formatUZS(deliveryFeeUzs)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-headline text-title-md text-light-on-surface">
                Jami toʻlov
              </span>
              <span className="font-mono text-title-lg tabular-nums text-[#6B1831]">
                {formatUZS(grandTotalUzs)}
              </span>
            </div>

            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3.5 font-body text-label-lg transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary shadow-sm"
              >
                <span>Buyurtmaga oʻtish</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </motion.div>
          </aside>
        </div>
      )}
    </main>
  );
}
