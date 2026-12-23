"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "./AuthContext";
import { useCart } from "./CartContext";

const DRAWER_LINKS = [
  { href: "/", label: "Bosh sahifa", icon: "home", desc: "Qishki yangiliklar va kombolar" },
  { href: "/menu", label: "Bizning menyu", icon: "restaurant_menu", desc: "40+ ichimlik, toust va pishiriqlar" },
  { href: "/locations", label: "Kafelarimiz", icon: "location_on", desc: "Toshkent filiallari va ish vaqti" },
  { href: "/cart", label: "Savat", icon: "shopping_bag", desc: "Tanlangan mahsulotlar va toʻlov" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const { user, loading, logout } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!profileOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileOpen(false);
    };
    window.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [profileOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <div className="sticky top-0 z-30">
        {/* Symmetric Blush-Cream Header (#F2E2DA): Left Hamburger · Center Logo · Right Icons */}
        <header className="bg-[#F2E2DA]/95 backdrop-blur-md border-b border-[#FFFBF5]">
          <div className="relative w-full max-w-screen-2xl mx-auto px-page-margin md:px-gutter-xl h-16 md:h-[68px] flex items-center justify-between">
            {/* Left: Menu Drawer Trigger */}
            <div className="flex items-center">
              <motion.button
                whileTap={{ scale: 0.93 }}
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Menyuni ochish"
                aria-expanded={drawerOpen}
                className="inline-flex items-center gap-2 rounded-full px-2.5 py-2 -ml-1.5 text-[#6B1831] hover:bg-[#6B1831]/10 transition-colors"
              >
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                  menu
                </span>
                <span className="hidden sm:inline font-body text-label-lg font-bold tracking-wide">
                  Menyu
                </span>
              </motion.button>
            </div>

            {/* Center: Official Stacked COSTA COFFEE SVG Wordmark */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 flex items-center"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Image
                  src="/images/costa-logo.svg"
                  alt="Costa Coffee"
                  width={100}
                  height={42}
                  priority
                  className="h-9 md:h-10 w-auto"
                />
              </motion.div>
            </Link>

            {/* Right: Location Pin, Cart Bag, Account */}
            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                href="/locations"
                aria-label="Kafelar"
                title="Kafelar"
                className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                  pathname.startsWith("/locations")
                    ? "bg-[#6B1831] text-white"
                    : "text-[#6B1831] hover:bg-[#6B1831]/10"
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1", fontSize: "22px" }}
                  aria-hidden="true"
                >
                  location_on
                </span>
              </Link>

              <Link
                href="/cart"
                aria-label={`Savat (${totalCount} ta mahsulot)`}
                title="Savat"
                className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                  pathname.startsWith("/cart")
                    ? "bg-[#6B1831] text-white"
                    : "text-[#6B1831] hover:bg-[#6B1831]/10"
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1", fontSize: "22px" }}
                  aria-hidden="true"
                >
                  shopping_bag
                </span>
                <AnimatePresence mode="popLayout">
                  {totalCount > 0 && (
                    <motion.span
                      key={totalCount}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 520, damping: 24 }}
                      className={`absolute -top-0.5 -right-0.5 min-w-[19px] h-[19px] px-1 rounded-full font-mono text-[11px] font-bold inline-flex items-center justify-center tabular-nums shadow-xs ${
                        pathname.startsWith("/cart")
                          ? "bg-white text-[#6B1831]"
                          : "bg-[#6B1831] text-white"
                      }`}
                    >
                      {totalCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>

              {!loading &&
                (user ? (
                  <div ref={profileRef} className="relative">
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={() => setProfileOpen((o) => !o)}
                      aria-expanded={profileOpen}
                      aria-haspopup="menu"
                      aria-label={`${user.name} profili`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full h-10 bg-[#6B1831] text-white px-3 hover:bg-[#4D0929] transition-colors shadow-2xs"
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1", fontSize: "20px" }}
                        aria-hidden="true"
                      >
                        person
                      </span>
                      <span className="hidden md:inline font-body text-label-sm font-bold">
                        {user.name.split(" ")[0]}
                      </span>
                      <motion.span
                        animate={{ rotate: profileOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="material-symbols-outlined text-[18px]"
                        aria-hidden="true"
                      >
                        expand_more
                      </motion.span>
                    </motion.button>

                    <AnimatePresence>
                      {profileOpen && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: -8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.95 }}
                          transition={{ type: "spring", stiffness: 420, damping: 28 }}
                          className="absolute right-0 mt-2 w-60 rounded-2xl bg-white border border-[#EAE2DC] shadow-[0_18px_40px_-12px_rgba(50,0,30,0.28)] overflow-hidden z-50"
                        >
                          <div className="px-4 py-3 bg-[#F2E2DA]/60 border-b border-[#EAE2DC]">
                            <p className="font-headline text-title-md font-bold text-[#6B1831] truncate">
                              {user.name}
                            </p>
                            <p className="font-mono text-label-sm text-[#5C5C5C]">
                              {user.phone}
                            </p>
                          </div>

                          <div className="p-1.5 flex flex-col gap-0.5">
                            <Link
                              href="/orders"
                              role="menuitem"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-body text-body-md font-semibold text-[#222322] hover:bg-[#FAF4EF] hover:text-[#6B1831] transition-colors"
                            >
                              <span className="material-symbols-outlined text-[19px] text-[#6B1831]" aria-hidden="true">
                                receipt_long
                              </span>
                              <span>Buyurtmalarim</span>
                            </Link>

                            <Link
                              href="/cart"
                              role="menuitem"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-body text-body-md font-semibold text-[#222322] hover:bg-[#FAF4EF] hover:text-[#6B1831] transition-colors"
                            >
                              <span className="material-symbols-outlined text-[19px] text-[#6B1831]" aria-hidden="true">
                                shopping_bag
                              </span>
                              <span>Savat ({totalCount})</span>
                            </Link>

                            <div className="my-1 border-t border-[#F0EAE4]" />

                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setProfileOpen(false);
                                logout();
                              }}
                              className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-body text-body-md font-semibold text-[#BA1A1A] hover:bg-[#FFE6E7] transition-colors text-left"
                            >
                              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                                logout
                              </span>
                              <span>Hisobdan chiqish</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href="/auth"
                    aria-label="Hisobga kirish"
                    title="Kirish"
                    className={`inline-flex items-center justify-center rounded-full h-10 w-10 transition-colors ${
                      pathname.startsWith("/auth")
                        ? "bg-[#6B1831] text-white"
                        : "text-[#6B1831] hover:bg-[#6B1831]/10"
                    }`}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1", fontSize: "22px" }}
                      aria-hidden="true"
                    >
                      person
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </header>
      </div>

      {/* Left Slide-Out Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-[#32001E]/45 backdrop-blur-xs"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              aria-label="Sayt navigatsiyasi"
              className="relative z-10 w-[86vw] max-w-[360px] h-full bg-[#FAF6F2] text-[#222322] shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Drawer Header */}
                <div className="bg-[#F2E2DA] px-6 h-16 md:h-[68px] flex items-center justify-between border-b border-[#E6DCD5]">
                  <Image
                    src="/images/costa-logo.svg"
                    alt="Costa Coffee"
                    width={90}
                    height={38}
                    className="h-8 w-auto"
                  />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Menyuni yopish"
                    className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#6B1831] hover:bg-[#6B1831]/10 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="p-4 flex flex-col gap-1.5">
                  {DRAWER_LINKS.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`group flex items-center justify-between gap-3 rounded-2xl p-3.5 transition-all ${
                          isActive
                            ? "bg-[#6B1831] text-white shadow-sm"
                            : "hover:bg-[#F2E2DA]/65 text-[#222322]"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? "bg-white/15 text-white"
                                : "bg-[#F2E2DA] text-[#6B1831] group-hover:bg-white"
                            }`}
                          >
                            <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                              {item.icon}
                            </span>
                          </span>
                          <div className="flex flex-col">
                            <span
                              className={`font-headline text-title-md font-bold ${
                                isActive ? "text-white" : "text-[#6B1831]"
                              }`}
                            >
                              {item.label}
                            </span>
                            <span
                              className={`font-body text-label-sm ${
                                isActive ? "text-[#F2E2DA]" : "text-[#5C5C5C]"
                              }`}
                            >
                              {item.desc}
                            </span>
                          </div>
                        </div>

                        {item.href === "/cart" && totalCount > 0 ? (
                          <span
                            className={`min-w-6 h-6 px-2 rounded-full font-mono text-label-sm font-bold inline-flex items-center justify-center ${
                              isActive
                                ? "bg-white text-[#6B1831]"
                                : "bg-[#6B1831] text-white"
                            }`}
                          >
                            {totalCount}
                          </span>
                        ) : (
                          <span
                            className={`material-symbols-outlined text-[18px] ${
                              isActive ? "text-white" : "text-[#8C3447]/60"
                            }`}
                            aria-hidden="true"
                          >
                            chevron_right
                          </span>
                        )}
                      </Link>
                    );
                  })}

                  {user && (
                    <Link
                      href="/orders"
                      onClick={() => setDrawerOpen(false)}
                      className={`group flex items-center justify-between gap-3 rounded-2xl p-3.5 transition-all ${
                        pathname.startsWith("/orders")
                          ? "bg-[#6B1831] text-white shadow-sm"
                          : "hover:bg-[#F2E2DA]/65 text-[#222322]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 ${
                            pathname.startsWith("/orders")
                              ? "bg-white/15 text-white"
                              : "bg-[#F2E2DA] text-[#6B1831]"
                          }`}
                        >
                          <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                            receipt_long
                          </span>
                        </span>
                        <div className="flex flex-col">
                          <span
                            className={`font-headline text-title-md font-bold ${
                              pathname.startsWith("/orders") ? "text-white" : "text-[#6B1831]"
                            }`}
                          >
                            Buyurtmalarim
                          </span>
                          <span
                            className={`font-body text-label-sm ${
                              pathname.startsWith("/orders") ? "text-[#F2E2DA]" : "text-[#5C5C5C]"
                            }`}
                          >
                            Faol va avvalgi buyurtmalar
                          </span>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        chevron_right
                      </span>
                    </Link>
                  )}
                </nav>
              </div>

              {/* Drawer Bottom Account Card */}
              <div className="p-4 border-t border-[#EAE2DC] bg-[#F4EFEA]">
                {user ? (
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-headline text-title-md font-bold text-[#6B1831] truncate">
                        {user.name}
                      </p>
                      <p className="font-mono text-label-sm text-[#5C5C5C]">
                        {user.phone}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setDrawerOpen(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#6B1831]/25 px-3.5 py-2 font-body text-label-sm font-bold text-[#6B1831] hover:bg-[#6B1831] hover:text-white transition-colors"
                    >
                      <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                        logout
                      </span>
                      <span>Chiqish</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth"
                    onClick={() => setDrawerOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6B1831] text-white py-3 font-body text-label-lg font-bold hover:bg-[#4D0929] transition-colors shadow-xs"
                  >
                    <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                      person
                    </span>
                    <span>Kirish / Roʻyxatdan oʻtish</span>
                  </Link>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
