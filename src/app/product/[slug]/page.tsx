import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { getAllProducts, getProductBySlug } from "@/lib/queries";

export async function generateStaticParams() {
  const all = await getAllProducts();
  return all.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return {
    title: product ? product.name : "Mahsulot topilmadi",
  };
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 w-full max-w-2xl mx-auto px-page-margin md:px-gutter-lg py-10">
            <div className="flex flex-col gap-5 animate-pulse">
              <div className="w-full aspect-square sm:aspect-[4/3] rounded-3xl bg-[#F2E2DA]/60" />
              <div className="h-8 w-2/3 rounded-md bg-[#F2E2DA]/60" />
              <div className="h-20 w-full rounded-md bg-[#F2E2DA]/40" />
              <div className="h-12 w-full rounded-full bg-[#F2E2DA]/60" />
            </div>
          </main>
        }
      >
        <ProductDetailContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
