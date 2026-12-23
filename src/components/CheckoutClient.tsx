"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { formatUZS } from "@/lib/format";
import { useAuth } from "./AuthContext";
import { useCart } from "./CartContext";
import { FadeInUp } from "./MotionPrimitives";

const PAYMENT_OPTIONS = [
  { id: "payme", label: "Payme" },
  { id: "click", label: "Click" },
  { id: "card", label: "Uzcard / Humo" },
  { id: "cash", label: "Kafeda naqd pul" },
];

export function CheckoutClient() {
  const { user, loading: authLoading } = useAuth();
  const {
    items,
    fulfillmentMode,
    selectedBranch,
    deliveryFeeUzs,
    grandTotalUzs,
    clearCart,
  } = useCart();

  const [nameOverride, setNameOverride] = useState<string | null>(null);
  const [phoneOverride, setPhoneOverride] = useState<string | null>(null);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("payme");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmation, setConfirmation] = useState<{
    orderCode: string;
    estimatedTime: string;
    totalUzs: number;
  } | null>(null);

  const customerName = nameOverride ?? user?.name ?? "";
  const customerPhone = phoneOverride ?? user?.phone ?? "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          fulfillmentMode,
          branchName: selectedBranch,
          deliveryAddress,
          paymentMethod,
          items,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Xatolik yuz berdi.");
        return;
      }

      setConfirmation({
        orderCode: data.orderCode,
        estimatedTime: data.estimatedTime,
        totalUzs: data.totalUzs,
      });
      clearCart();
    } catch {
      setErrorMsg("Tarmoq xatoligi. Qaytadan urinib koʻring.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Contextual Checkout Header */}
      <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-sm">
          <Link
            href="/cart"
            className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-on-surface hover:text-light-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
            <span>Savatga qaytish</span>
          </Link>
          <span className="font-body text-label-sm text-light-on-surface-variant inline-flex items-center gap-gutter-xs">
            <span
              className="material-symbols-outlined text-body-md text-light-tertiary"
              aria-hidden="true"
            >
              lock
            </span>
            Xavfsiz toʻlov
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-page-margin md:px-gutter-lg py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
        <FadeInUp>
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Buyurtmani rasmiylashtirish
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Aloqa maʼlumotlari va toʻlov turini tanlang
            </p>
          </div>
        </FadeInUp>

        {authLoading ? (
          <p className="font-body text-body-md text-light-on-surface-variant">
            Tekshirilmoqda...
          </p>
        ) : !user && !confirmation ? (
          <FadeInUp>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-md max-w-xl">
              <span
                className="material-symbols-outlined text-light-primary"
                style={{ fontSize: "44px" }}
                aria-hidden="true"
              >
                person_check
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Buyurtma berish uchun hisobingizga kiring
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Savatingizdagi mahsulotlar saqlab qolinadi. Telefon raqamingiz orqali SMS kod bilan roʻyxatdan oʻting yoki parol bilan kiring.
              </p>
              <Link
                href="/auth?next=/checkout"
                className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-3.5 font-body text-label-lg hover:bg-light-primary-container transition-colors"
              >
                Kirish / Roʻyxatdan oʻtish
              </Link>
            </div>
          </FadeInUp>
        ) : confirmation ? (
          <motion.section
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            role="status"
            className="bg-light-tertiary-container text-light-on-tertiary-container border border-light-tertiary/20 rounded-xl p-gutter-xl flex flex-col items-start gap-gutter-md max-w-xl"
          >
            <div className="w-12 h-12 rounded-full bg-light-tertiary text-light-on-tertiary inline-flex items-center justify-center">
              <span className="material-symbols-outlined" aria-hidden="true">
                check
              </span>
            </div>
            <div>
              <h2 className="font-headline text-headline-md">
                Buyurtma qabul qilindi! #{confirmation.orderCode}
              </h2>
              <p className="font-body text-body-lg mt-1">
                {fulfillmentMode === "delivery"
                  ? `Kuryer ${confirmation.estimatedTime} ichida yetkazib beradi.`
                  : `${selectedBranch} filialida ${confirmation.estimatedTime}da tayyor boʻladi.`}
              </p>
              <p className="font-mono text-title-md tabular-nums mt-2">
                Toʻlov summasi: {formatUZS(confirmation.totalUzs)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <Link
                href="/orders"
                className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors"
              >
                Buyurtmalarimni koʻrish
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-lg py-3 font-body text-label-lg hover:bg-light-surface-container transition-colors"
              >
                Menyuga qaytish
              </Link>
            </div>
          </motion.section>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
          >
            {/* Left: Contact, Pickup/Delivery & Payment */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Aloqa maʼlumotlari
                </h2>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-light-on-surface">
                    Ismingiz
                  </span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setNameOverride(e.target.value)}
                    className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-light-on-surface">
                    Telefon raqami
                  </span>
                  <input
                    type="tel"
                    inputMode="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setPhoneOverride(e.target.value)}
                    className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 font-mono text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                  />
                </label>
              </section>

              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    {fulfillmentMode === "delivery"
                      ? "Yetkazib berish manzili"
                      : "Qabul qilish joyi"}
                  </h2>
                  <span className="font-body text-label-sm text-light-primary">
                    {fulfillmentMode === "delivery" ? "Yetkazib berish" : "Olib ketish"}
                  </span>
                </div>

                {fulfillmentMode === "delivery" ? (
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-body text-label-lg text-light-on-surface">
                      Toʻliq manzil (koʻcha, uy, xonadon)
                    </span>
                    <input
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Toshkent sh., Amir Temur koʻchasi, 15-uy"
                      className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                    />
                  </label>
                ) : (
                  <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-start justify-between gap-gutter-sm">
                    <div>
                      <p className="font-body text-title-md text-light-on-surface">
                        {selectedBranch}
                      </p>
                      <p className="font-body text-label-sm text-light-tertiary pt-gutter-xs">
                        Taxminiy tayyor boʻlish vaqti: 10–15 daqiqa
                      </p>
                    </div>
                    <Link
                      href="/locations"
                      className="font-body text-label-lg text-light-primary hover:underline shrink-0"
                    >
                      Oʻzgartirish
                    </Link>
                  </div>
                )}
              </section>

              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Toʻlov usuli
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const selected = paymentMethod === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-center gap-gutter-sm rounded-lg px-gutter-md py-3 cursor-pointer transition-colors ${
                          selected
                            ? "border-2 border-light-primary bg-light-secondary-container"
                            : "border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low"
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={opt.id}
                          checked={selected}
                          onChange={() => setPaymentMethod(opt.id)}
                          className="text-light-primary focus:ring-light-primary"
                        />
                        <span
                          className={`font-body text-label-lg ${
                            selected
                              ? "text-light-on-secondary-container"
                              : "text-light-on-surface"
                          }`}
                        >
                          {opt.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Right: Order Summary & Submit */}
            <aside className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md sticky top-24">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Buyurtma tarkibi
              </h2>

              <div className="flex flex-col gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-start justify-between gap-gutter-sm font-body text-body-md"
                  >
                    <span className="text-light-on-surface">
                      {item.quantity}× {item.productName} ({item.sizeLabel}
                      {item.addons.length > 0 ? `, ${item.addons.join(", ")}` : ""})
                    </span>
                    <span className="font-mono tabular-nums text-light-on-surface whitespace-nowrap">
                      {formatUZS(item.unitPriceUzs * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
                <div className="flex items-center justify-between font-body text-body-md">
                  <span className="text-light-on-surface-variant">
                    {fulfillmentMode === "delivery" ? "Yetkazib berish" : "Olib ketish"}
                  </span>
                  <span className="font-mono tabular-nums text-light-tertiary">
                    {deliveryFeeUzs === 0 ? "Bepul" : formatUZS(deliveryFeeUzs)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-headline text-title-md text-light-on-surface">
                  Jami
                </span>
                <span className="font-mono text-title-lg tabular-nums text-[#6B1831]">
                  {formatUZS(grandTotalUzs)}
                </span>
              </div>

              <AnimatePresence>
                {errorMsg && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-md bg-light-error-container text-light-on-error-container px-gutter-md py-2 font-body text-body-md"
                  >
                    {errorMsg}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={submitting || items.length === 0}
                className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3.5 font-body text-label-lg transition-colors duration-150 hover:bg-light-primary-container disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary shadow-sm"
              >
                <span>
                  {submitting
                    ? "Yuborilmoqda..."
                    : `Buyurtmani tasdiqlash · ${formatUZS(grandTotalUzs)}`}
                </span>
              </motion.button>
            </aside>
          </form>
        )}
      </main>
    </div>
  );
}
