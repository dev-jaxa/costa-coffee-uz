"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { formatUZS } from "@/lib/format";
import { useAuth } from "./AuthContext";
import { FadeInUp } from "./MotionPrimitives";

interface OrderItemDTO {
  id: number;
  productName: string;
  sizeLabel: string;
  addonsText: string;
  quantity: number;
  lineTotalUzs: number;
}

interface OrderDTO {
  id: number;
  orderCode: string;
  fulfillmentMode: string;
  branchName: string;
  deliveryAddress: string;
  paymentMethod: string;
  totalUzs: number;
  status: string;
  createdAt: string;
  items: OrderItemDTO[];
}

const STATUS_LABELS: Record<string, string> = {
  received: "Qabul qilindi",
  preparing: "Tayyorlanmoqda",
  ready: "Olib ketishga tayyor",
};

export function OrdersClient() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<OrderDTO[]>([]);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    Promise.resolve().then(() => {
      if (active) setFetching(true);
    });
    fetch("/api/orders", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { orders: [] }))
      .then((data) => {
        if (active) setOrders(Array.isArray(data.orders) ? data.orders : []);
      })
      .finally(() => {
        if (active) setFetching(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-page-margin md:px-gutter-lg py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
      <FadeInUp>
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Buyurtmalarim
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Faol va avvalgi buyurtmalaringiz hamda olib ketish kodlari
          </p>
        </div>
      </FadeInUp>

      {authLoading ? (
        <p className="font-body text-body-md text-light-on-surface-variant">
          Tekshirilmoqda...
        </p>
      ) : !user ? (
        <FadeInUp>
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span
              className="material-symbols-outlined text-light-primary"
              style={{ fontSize: "44px" }}
              aria-hidden="true"
            >
              lock
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Buyurtmalarni koʻrish uchun tizimga kiring
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Telefon raqamingiz va parolingiz orqali kirib, barcha buyurtmalaringizni kuzatishingiz mumkin.
            </p>
            <Link
              href="/auth?next=/orders"
              className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors"
            >
              Kirish / Roʻyxatdan oʻtish
            </Link>
          </div>
        </FadeInUp>
      ) : fetching ? (
        <p className="font-body text-body-md text-light-on-surface-variant">
          Buyurtmalar yuklanmoqda...
        </p>
      ) : orders.length === 0 ? (
        <FadeInUp>
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Hozircha buyurtmalar yoʻq
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Menyudan sevimli ichimligingizni tanlab birinchi buyurtmani bering.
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
        <div className="flex flex-col gap-gutter-md">
          {orders.map((order, idx) => (
            <motion.article
              key={order.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-mono text-title-lg text-[#6B1831] font-semibold">
                    #{order.orderCode}
                  </span>
                  <span className="rounded-full bg-light-tertiary-container text-light-on-tertiary-container px-gutter-md py-1 font-body text-label-sm">
                    {STATUS_LABELS[order.status] || order.status}
                  </span>
                </div>
                <span className="font-mono text-title-md tabular-nums text-light-on-surface">
                  {formatUZS(order.totalUzs)}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between font-body text-body-md"
                  >
                    <span className="text-light-on-surface">
                      {item.quantity}× {item.productName} ({item.sizeLabel}
                      {item.addonsText ? `, ${item.addonsText}` : ""})
                    </span>
                    <span className="font-mono tabular-nums text-light-on-surface-variant">
                      {formatUZS(item.lineTotalUzs)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant font-body text-label-sm text-light-on-surface-variant">
                <span>
                  {order.fulfillmentMode === "delivery"
                    ? `Yetkazib berish: ${order.deliveryAddress}`
                    : `Olib ketish: ${order.branchName}`}
                </span>
                <span className="uppercase font-mono">{order.paymentMethod}</span>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </main>
  );
}
