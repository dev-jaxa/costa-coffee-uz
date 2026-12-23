import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { LocationsClient } from "@/components/LocationsClient";
import { Navbar } from "@/components/Navbar";
import { getAllBranches } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Kafelar",
};

export default async function LocationsPage() {
  const allBranches = await getAllBranches();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <LocationsClient branches={allBranches} />
      <Footer />
    </div>
  );
}
