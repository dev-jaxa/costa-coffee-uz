import type { Metadata } from "next";
import { CartClient } from "@/components/CartClient";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Savat",
};

export default function CartPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CartClient />
      <Footer />
    </div>
  );
}
