import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { OrdersClient } from "@/components/OrdersClient";

export const metadata: Metadata = {
  title: "Buyurtmalarim",
};

export default function OrdersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <OrdersClient />
      <Footer />
    </div>
  );
}
