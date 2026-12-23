import { Footer } from "@/components/Footer";
import { HomeClient } from "@/components/HomeClient";
import { Navbar } from "@/components/Navbar";
import { getAllBranches, getAllProducts } from "@/lib/queries";

export default async function HomePage() {
  const [allProducts, branchList] = await Promise.all([
    getAllProducts(),
    getAllBranches(),
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HomeClient allProducts={allProducts} branchList={branchList} />
      <Footer />
    </div>
  );
}
