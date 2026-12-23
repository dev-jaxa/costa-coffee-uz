import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthClient } from "@/components/AuthClient";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Kirish va roʻyxatdan oʻtish",
};

export default function AuthPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center p-gutter-xl font-body text-body-md text-light-on-surface-variant">
            Yuklanmoqda...
          </div>
        }
      >
        <AuthClient />
      </Suspense>
      <Footer />
    </div>
  );
}
