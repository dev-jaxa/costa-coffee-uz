"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useAuth } from "./AuthContext";
import { FadeInUp } from "./MotionPrimitives";

export function AuthClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") || "/";
  const { setUser } = useAuth();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [phone, setPhone] = useState("+998 ");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [demoCode, setDemoCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Kirishda xatolik yuz berdi.");
        return;
      }
      setUser(data.user);
      router.push(nextUrl);
      router.refresh();
    } catch {
      setErrorMsg("Tarmoq xatoligi. Qaytadan urinib koʻring.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendCode = async () => {
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "SMS kod yuborishda xatolik.");
        return;
      }
      setCodeSent(true);
      setDemoCode(data.demoCode || null);
    } catch {
      setErrorMsg("Tarmoq xatoligi. Qaytadan urinib koʻring.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeSent) {
      await handleSendCode();
      return;
    }
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, code, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Roʻyxatdan oʻtishda xatolik.");
        return;
      }
      setUser(data.user);
      router.push(nextUrl);
      router.refresh();
    } catch {
      setErrorMsg("Tarmoq xatoligi. Qaytadan urinib koʻring.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-1 w-full bg-[#F2E2DA]/55 py-10 md:py-16 px-page-margin flex items-center justify-center">
      <FadeInUp className="w-full max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-[#E6E1DC] shadow-[0_24px_60px_-18px_rgba(107,24,49,0.18)]">
          {/* Left Burgundy Showcase */}
          <div className="hidden lg:flex lg:col-span-5 bg-[#6B1831] text-white p-10 flex-col justify-between relative overflow-hidden">
            <div className="flex flex-col gap-5 relative z-10">
              <span className="inline-flex items-center self-start rounded-full bg-white/15 px-3.5 py-1 font-body text-label-sm font-semibold tracking-wide">
                Costa Coffee Oʻzbekiston
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] font-bold">
                Sevimli qahvangiz bir qadam yaqinroq
              </h2>
              <p className="font-body text-body-md text-[#F2E2DA]">
                Telefon raqamingiz orqali shaxsiy kabinetga kiring, navbatsiz olib ketish buyurtmalarini bering va bonuslarni yigʻib boring.
              </p>

              <ul className="flex flex-col gap-3 pt-2 font-body text-body-md text-white/95">
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white/15 inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      bolt
                    </span>
                  </span>
                  <span>10–15 daqiqada kafeda tayyor</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white/15 inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      sms
                    </span>
                  </span>
                  <span>SMS kod bilan himoyalangan hisob</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white/15 inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      history
                    </span>
                  </span>
                  <span>Buyurtmalar tarixi va tezkor qayta buyurtma</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 flex items-center justify-between relative z-10">
              <Image
                src="/images/mocha-italia-stamp.webp"
                alt="Mocha Italia Signature Taste"
                width={80}
                height={80}
                className="w-20 h-20 object-contain opacity-95"
              />
              <span className="font-body text-label-sm text-[#F2E2DA]/80">
                Est. London 1971
              </span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center gap-6">
            <div className="flex flex-col items-center text-center gap-2">
              <Image
                src="/images/costa-logo.svg"
                alt="Costa Coffee"
                width={96}
                height={40}
                className="h-10 w-auto mb-1"
              />
              <h1 className="font-headline text-headline-md md:text-[26px] text-[#6B1831] font-bold">
                {mode === "login" ? "Xush kelibsiz!" : "Hisob yarating"}
              </h1>
              <p className="font-body text-body-md text-[#5C5C5C]">
                {mode === "login"
                  ? "Telefon raqamingiz va parolingiz orqali tizimga kiring"
                  : "Telefon raqamingizni SMS kod orqali tasdiqlab hisob yarating"}
              </p>
            </div>

            {/* Animated Pill Switcher */}
            <div className="grid grid-cols-2 gap-1 p-1.5 rounded-full bg-[#F2E2DA]/70">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setErrorMsg("");
                }}
                className={`relative py-2.5 rounded-full font-body text-label-lg font-bold transition-colors ${
                  mode === "login" ? "text-white" : "text-[#6B1831]"
                }`}
              >
                {mode === "login" && (
                  <motion.span
                    layoutId="auth-mode-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#6B1831] shadow-xs"
                  />
                )}
                <span className="relative z-10">Kirish</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setErrorMsg("");
                }}
                className={`relative py-2.5 rounded-full font-body text-label-lg font-bold transition-colors ${
                  mode === "register" ? "text-white" : "text-[#6B1831]"
                }`}
              >
                {mode === "register" && (
                  <motion.span
                    layoutId="auth-mode-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#6B1831] shadow-xs"
                  />
                )}
                <span className="relative z-10">Roʻyxatdan oʻtish</span>
              </button>
            </div>

            {mode === "login" ? (
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-lg text-[#222322]">
                    Telefon raqami
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined absolute left-3.5 text-[#6B1831]/70 pointer-events-none"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="w-full rounded-xl bg-[#F4F3EF] border border-[#E6E1DC] pl-11 pr-4 py-3 font-mono text-body-md text-[#222322] focus:bg-white focus:border-[#6B1831] focus:ring-2 focus:ring-[#6B1831]/15 outline-none transition-all"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-lg text-[#222322]">
                    Parol
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined absolute left-3.5 text-[#6B1831]/70 pointer-events-none"
                      aria-hidden="true"
                    >
                      lock
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl bg-[#F4F3EF] border border-[#E6E1DC] pl-11 pr-11 py-3 font-body text-body-md text-[#222322] focus:bg-white focus:border-[#6B1831] focus:ring-2 focus:ring-[#6B1831]/15 outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? "Parolni yashirish" : "Parolni koʻrsatish"}
                      className="absolute right-3 text-[#5C5C5C] hover:text-[#6B1831]"
                    >
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        {showPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </label>

                <AnimatePresence>
                  {errorMsg && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl bg-[#FFE6E7] text-[#93000A] px-4 py-2.5 font-body text-body-md"
                    >
                      {errorMsg}
                    </motion.p>
                  )}
                </AnimatePresence>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="mt-1 w-full rounded-full bg-[#6B1831] text-white py-3.5 font-body text-label-lg font-bold hover:bg-[#4D0929] transition-colors disabled:opacity-50 shadow-sm"
                >
                  {loading ? "Tekshirilmoqda..." : "Hisobga kirish"}
                </motion.button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-lg text-[#222322]">
                    Ismingiz
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined absolute left-3.5 text-[#6B1831]/70 pointer-events-none"
                      aria-hidden="true"
                    >
                      person
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Azizbek Karimov"
                      className="w-full rounded-xl bg-[#F4F3EF] border border-[#E6E1DC] pl-11 pr-4 py-3 font-body text-body-md text-[#222322] focus:bg-white focus:border-[#6B1831] focus:ring-2 focus:ring-[#6B1831]/15 outline-none transition-all"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-lg text-[#222322]">
                    Telefon raqami
                  </span>
                  <div className="flex gap-2">
                    <div className="relative flex-1 flex items-center">
                      <span
                        className="material-symbols-outlined absolute left-3.5 text-[#6B1831]/70 pointer-events-none"
                        aria-hidden="true"
                      >
                        call
                      </span>
                      <input
                        type="tel"
                        inputMode="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setCodeSent(false);
                          setDemoCode(null);
                        }}
                        placeholder="+998 90 123 45 67"
                        className="w-full rounded-xl bg-[#F4F3EF] border border-[#E6E1DC] pl-11 pr-4 py-3 font-mono text-body-md text-[#222322] focus:bg-white focus:border-[#6B1831] focus:ring-2 focus:ring-[#6B1831]/15 outline-none transition-all"
                      />
                    </div>
                    {codeSent && (
                      <button
                        type="button"
                        onClick={handleSendCode}
                        disabled={loading}
                        className="shrink-0 rounded-xl border border-[#CDCDCD] px-3.5 font-body text-label-sm font-semibold text-[#6B1831] hover:border-[#6B1831] transition-colors"
                      >
                        Qayta kod
                      </button>
                    )}
                  </div>
                </label>

                <AnimatePresence>
                  {codeSent && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col gap-4 overflow-hidden"
                    >
                      {demoCode && (
                        <div className="rounded-xl bg-[#E7F4E4] border border-[#408336]/25 text-[#1F4E19] px-4 py-2.5 flex items-center justify-between gap-2">
                          <span className="font-body text-label-sm">
                            SMS kod keldi (Demo):{" "}
                            <strong className="font-mono text-body-md">{demoCode}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => setCode(demoCode)}
                            className="font-body text-label-sm font-bold underline shrink-0"
                          >
                            Kiritish
                          </button>
                        </div>
                      )}

                      <label className="flex flex-col gap-1.5">
                        <span className="font-body text-label-lg text-[#222322]">
                          6 xonali SMS kod
                        </span>
                        <div className="relative flex items-center">
                          <span
                            className="material-symbols-outlined absolute left-3.5 text-[#6B1831]/70 pointer-events-none"
                            aria-hidden="true"
                          >
                            sms
                          </span>
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            required
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            placeholder="123456"
                            className="w-full rounded-xl bg-[#F4F3EF] border border-[#E6E1DC] pl-11 pr-4 py-3 font-mono text-body-md tracking-[0.25em] text-[#222322] focus:bg-white focus:border-[#6B1831] focus:ring-2 focus:ring-[#6B1831]/15 outline-none transition-all"
                          />
                        </div>
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="font-body text-label-lg text-[#222322]">
                          Parol oʻylab toping
                        </span>
                        <div className="relative flex items-center">
                          <span
                            className="material-symbols-outlined absolute left-3.5 text-[#6B1831]/70 pointer-events-none"
                            aria-hidden="true"
                          >
                            lock
                          </span>
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            minLength={6}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Kamida 6 ta belgi"
                            className="w-full rounded-xl bg-[#F4F3EF] border border-[#E6E1DC] pl-11 pr-11 py-3 font-body text-body-md text-[#222322] focus:bg-white focus:border-[#6B1831] focus:ring-2 focus:ring-[#6B1831]/15 outline-none transition-all"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((s) => !s)}
                            aria-label={showPassword ? "Parolni yashirish" : "Parolni koʻrsatish"}
                            className="absolute right-3 text-[#5C5C5C] hover:text-[#6B1831]"
                          >
                            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                              {showPassword ? "visibility_off" : "visibility"}
                            </span>
                          </button>
                        </div>
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {errorMsg && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl bg-[#FFE6E7] text-[#93000A] px-4 py-2.5 font-body text-body-md"
                    >
                      {errorMsg}
                    </motion.p>
                  )}
                </AnimatePresence>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="mt-1 w-full rounded-full bg-[#6B1831] text-white py-3.5 font-body text-label-lg font-bold hover:bg-[#4D0929] transition-colors disabled:opacity-50 shadow-sm"
                >
                  {loading
                    ? "Yuborilmoqda..."
                    : codeSent
                    ? "Tasdiqlash va kirish"
                    : "SMS tasdiqlash kodini olish"}
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </FadeInUp>
    </main>
  );
}
