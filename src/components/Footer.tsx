import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-section">
      {/* Main Costa Burgundy Footer (#6B1831) matching costa.co.uk */}
      <div className="bg-[#6B1831] text-white">
        <div className="w-full max-w-screen-2xl mx-auto px-page-margin md:px-gutter-xl py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Multi-column links */}
          <div className="md:col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-white font-bold">
                Bizning menyu
              </h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-[#F2E2DA]">
                <li>
                  <Link href="/menu" className="hover:text-white hover:underline">
                    Qishki maxsus ichimliklar
                  </Link>
                </li>
                <li>
                  <Link href="/menu" className="hover:text-white hover:underline">
                    Issiq qahva va Latte
                  </Link>
                </li>
                <li>
                  <Link href="/menu" className="hover:text-white hover:underline">
                    Frappé va Muzli ichimliklar
                  </Link>
                </li>
                <li>
                  <Link href="/menu" className="hover:text-white hover:underline">
                    Toustlar va Pishiriqlar
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-white font-bold">
                Hisobim
              </h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-[#F2E2DA]">
                <li>
                  <Link href="/auth" className="hover:text-white hover:underline">
                    Hisobga kirish
                  </Link>
                </li>
                <li>
                  <Link href="/auth" className="hover:text-white hover:underline">
                    SMS orqali roʻyxatdan oʻtish
                  </Link>
                </li>
                <li>
                  <Link href="/orders" className="hover:text-white hover:underline">
                    Buyurtmalarim
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-white hover:underline">
                    Savatni koʻrish
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-white font-bold">
                Costa Oʻzbekiston
              </h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-[#F2E2DA]">
                <li>
                  <Link href="/locations" className="hover:text-white hover:underline">
                    Toshkent filiallari
                  </Link>
                </li>
                <li>
                  <Link href="/locations" className="hover:text-white hover:underline">
                    Ish vaqti va manzillar
                  </Link>
                </li>
                <li>
                  <span className="text-[#F2E2DA]/80">Mocha Italia · Est. 1971</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Official Mocha Italia Signature Taste Stamp at end of Footer */}
          <div className="md:col-span-3 flex md:justify-end items-center">
            <Image
              src="/images/mocha-italia-stamp.webp"
              alt="Costa Mocha Italia signature taste stamp"
              width={104}
              height={104}
              className="w-24 h-24 md:w-[104px] md:h-[104px] object-contain"
            />
          </div>
        </div>
      </div>

      {/* Sub-footer Deep Plum-Black (#32001E) */}
      <div className="bg-[#32001E] text-[#F2E2DA]">
        <div className="w-full max-w-screen-2xl mx-auto px-page-margin md:px-gutter-xl py-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-label-sm">
          <span>© 2026 Costa Coffee Uzbekistan. Barcha huquqlar himoyalangan.</span>
          <span>Barcha narxlar Oʻzbekiston soʻmida (UZS) koʻrsatilgan</span>
        </div>
      </div>
    </footer>
  );
}
