import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { MenuClient } from "@/components/MenuClient";
import { Navbar } from "@/components/Navbar";
import { getAllProducts } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Menyu",
};

export default async function MenuPage() {
  const allProducts = await getAllProducts();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <MenuClient products={allProducts} />
      <Footer />
    </div>
  );
}
