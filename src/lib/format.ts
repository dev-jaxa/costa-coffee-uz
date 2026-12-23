export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} soʻm`;
}

export interface SizeOption {
  label: string;
  volume: string;
  deltaUzs: number;
}

export interface MilkOption {
  id: string;
  name: string;
  priceUzs: number;
  tag?: string;
}

export interface AddonOption {
  id: string;
  name: string;
  priceUzs: number;
  icon: string;
}

export const DRINK_SIZES: SizeOption[] = [
  { label: "Kichik", volume: "250 ml", deltaUzs: -4000 },
  { label: "Oʻrta", volume: "350 ml", deltaUzs: 0 },
  { label: "Katta", volume: "450 ml", deltaUzs: 5000 },
];

export const MILK_OPTIONS: MilkOption[] = [
  { id: "classic", name: "Classic sut", priceUzs: 0, tag: "Standart" },
  { id: "coconut", name: "Kokos suti", priceUzs: 6000, tag: "Oʻsimlik" },
  { id: "oat", name: "Oat suti", priceUzs: 6000, tag: "Oʻsimlik" },
  { id: "almond", name: "Almond suti", priceUzs: 6000, tag: "Oʻsimlik" },
  { id: "lactose-free", name: "Free-lactose suti", priceUzs: 5000, tag: "Laktozasiz" },
];

export const DRINK_ADDONS: AddonOption[] = [
  { id: "caramel-syrup", name: "Karamel siropi", priceUzs: 4000, icon: "water_drop" },
  { id: "vanilla-syrup", name: "Vanil siropi", priceUzs: 4000, icon: "spa" },
  { id: "extra-shot", name: "Qoʻshimcha espresso shot", priceUzs: 7000, icon: "bolt" },
];

export const DELIVERY_FEE_UZS = 12000;
