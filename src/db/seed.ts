import { db } from "./index";
import { branches, products } from "./schema";

export const INITIAL_PRODUCTS = [
  // ❄️ Winter Specials (Qishki maxsus)
  {
    slug: "gingerbread-latte",
    name: "Gingerbread Latte",
    description:
      "Zanjabil va dolchin siropi, Mocha Italia espresso hamda mayin sut koʻpikli qishki xit.",
    priceUzs: 44000,
    volume: "350 ml · Qishki",
    category: "winter",
    tags: "dairy-free",
    imageUrl: "/images/gingerbread-latte.jpg",
    featured: true,
    sortOrder: 1,
  },
  {
    slug: "black-forest-hot-chocolate",
    name: "Black Forest Hot Chocolate",
    description:
      "Toʻq shokolad, olcha siropi, qaymoqli krem va shokolad qirindili qishki issiq shokolad.",
    priceUzs: 46000,
    volume: "350 ml · Qishki",
    category: "winter",
    tags: "",
    imageUrl: "/images/black-forest-hot-choc.jpg",
    featured: true,
    sortOrder: 2,
  },
  {
    slug: "caramel-nutcracker-latte",
    name: "Caramel Nutcracker Latte",
    description: "Qovurilgan funduk va oltin karamel taʼmli bayramona latte.",
    priceUzs: 45000,
    volume: "350 ml · Qishki",
    category: "winter",
    tags: "dairy-free",
    imageUrl: "/images/caramel-latte.png",
    featured: false,
    sortOrder: 3,
  },
  {
    slug: "golden-hazel-latte",
    name: "Golden Hazel Latte",
    description:
      "Funduk va shokolad pralineli qishki maxsus latte.",
    priceUzs: 48000,
    volume: "350 ml · Qishki",
    category: "winter",
    tags: "",
    imageUrl: "/images/home/promo-3.jpg",
    featured: false,
    sortOrder: 4,
  },
  {
    slug: "ultimate-yule-brownie-latte",
    name: "Yule Brownie Chocolate Latte",
    description:
      "Shokoladli brauni taʼmi va shokoladli krem bilan bezatilgan qishki ichimlik.",
    priceUzs: 47000,
    volume: "350 ml · Qishki",
    category: "winter",
    tags: "",
    imageUrl: "/images/hot-chocolate.jpg",
    featured: false,
    sortOrder: 5,
  },
  {
    slug: "terrys-chocolate-orange-hot-choc",
    name: "Spiced Orange Hot Chocolate",
    description:
      "Apelsin sedrasi, toʻq shokolad va mayin qaymoq koʻpikli qishki issiq shokolad.",
    priceUzs: 46000,
    volume: "350 ml · Qishki",
    category: "winter",
    tags: "",
    imageUrl: "/images/black-forest-hot-choc.jpg",
    featured: false,
    sortOrder: 6,
  },

  // ☕ Classic Hot Coffees (Issiq qahva)
  {
    slug: "flat-white",
    name: "Flat White",
    description:
      "Mocha Italia donalaridan tayyorlangan ikki hissa espresso va ipakdek bugʻlangan sut.",
    priceUzs: 34000,
    volume: "350 ml · Issiq",
    category: "hot",
    tags: "dairy-free",
    imageUrl: "/images/flat-white.png",
    featured: true,
    sortOrder: 7,
  },
  {
    slug: "cappuccino",
    name: "Cappuccino",
    description:
      "Qalin baxmaldek sut koʻpigi va kakao sepilgan boy taʼmli klassik kapuchino.",
    priceUzs: 34000,
    volume: "350 ml · Issiq",
    category: "hot",
    tags: "dairy-free",
    imageUrl: "/images/cappuccino.jpg",
    featured: true,
    sortOrder: 8,
  },
  {
    slug: "signature-latte",
    name: "Signature Latte",
    description:
      "Costa Coffee ning klassik yumshoq sutli va muvozanatli espressoli lattesi.",
    priceUzs: 36000,
    volume: "350 ml · Issiq",
    category: "hot",
    tags: "dairy-free",
    imageUrl: "/images/home/promo-2.webp",
    featured: true,
    sortOrder: 9,
  },
  {
    slug: "caramel-macchiato",
    name: "Caramel Macchiato",
    description:
      "Vanil siropi, bugʻlangan sut va oltin karamel chiziqlari bilan espresso.",
    priceUzs: 39000,
    volume: "350 ml · Issiq",
    category: "hot",
    tags: "dairy-free",
    imageUrl: "/images/caramel-latte.png",
    featured: true,
    sortOrder: 10,
  },
  {
    slug: "americano",
    name: "Americano",
    description:
      "Issiq suv va boy kremli ikki hissa Mocha Italia espressosi.",
    priceUzs: 28000,
    volume: "350 ml · Issiq",
    category: "hot",
    tags: "dairy-free",
    imageUrl: "/images/hero-coffee.png",
    featured: false,
    sortOrder: 11,
  },
  {
    slug: "spanish-latte",
    name: "Spanish Latte",
    description:
      "Qaymoqli quyultirilgan sut va ikki hissa espressoning shirin uygʻunligi.",
    priceUzs: 40000,
    volume: "350 ml · Issiq",
    category: "hot",
    tags: "",
    imageUrl: "/images/home/promo-3.jpg",
    featured: false,
    sortOrder: 12,
  },
  {
    slug: "mocha",
    name: "Mocha",
    description:
      "Issiq shokolad va Mocha Italia espressosining mukammal uygʻunligi.",
    priceUzs: 38000,
    volume: "350 ml · Issiq",
    category: "hot",
    tags: "dairy-free",
    imageUrl: "/images/hot-chocolate.jpg",
    featured: false,
    sortOrder: 13,
  },
  {
    slug: "cortado",
    name: "Cortado",
    description: "Teng nisbatda qisqa espresso va mayin bugʻlangan sut.",
    priceUzs: 30000,
    volume: "180 ml · Issiq",
    category: "hot",
    tags: "dairy-free",
    imageUrl: "/images/flat-white.png",
    featured: false,
    sortOrder: 14,
  },
  {
    slug: "espresso",
    name: "Espresso",
    description: "Mocha Italia donalaridan tayyorlangan sof va kuchli espresso.",
    priceUzs: 22000,
    volume: "60 ml · Issiq",
    category: "hot",
    tags: "dairy-free",
    imageUrl: "/images/cappuccino.jpg",
    featured: false,
    sortOrder: 15,
  },

  // 🍵 Tea & Hot Chocolate (Choy va Shokolad)
  {
    slug: "classic-hot-chocolate",
    name: "Hot Chocolate",
    description:
      "Baxmaldek mayin bugʻlangan sut va haqiqiy kakao bilan tayyorlangan issiq shokolad.",
    priceUzs: 36000,
    volume: "350 ml · Issiq",
    category: "tea",
    tags: "dairy-free",
    imageUrl: "/images/hot-chocolate.jpg",
    featured: true,
    sortOrder: 16,
  },
  {
    slug: "chai-latte",
    name: "Chai Latte",
    description:
      "Xushboʻy ziravorlar (dolchin, kardamon) va iliq sutli choy latte.",
    priceUzs: 37000,
    volume: "350 ml · Issiq",
    category: "tea",
    tags: "dairy-free",
    imageUrl: "/images/tea.jpg",
    featured: false,
    sortOrder: 17,
  },
  {
    slug: "matcha-latte-hot",
    name: "Matcha Latte",
    description: "Yapon koʻk matcha choyi va mayin bugʻlangan sut.",
    priceUzs: 41000,
    volume: "350 ml · Issiq",
    category: "tea",
    tags: "dairy-free",
    imageUrl: "/images/iced-matcha.png",
    featured: false,
    sortOrder: 18,
  },
  {
    slug: "english-breakfast-tea",
    name: "English Breakfast Tea",
    description: "Klassik toʻq bargli qora choy — choynakda yoki stakanda.",
    priceUzs: 20000,
    volume: "350 ml · Issiq",
    category: "tea",
    tags: "dairy-free",
    imageUrl: "/images/tea.jpg",
    featured: false,
    sortOrder: 19,
  },
  {
    slug: "earl-grey-tea",
    name: "Earl Grey Tea",
    description: "Bergamot iforli nafis klassik qora choy.",
    priceUzs: 22000,
    volume: "350 ml · Issiq",
    category: "tea",
    tags: "dairy-free",
    imageUrl: "/images/tea.jpg",
    featured: false,
    sortOrder: 20,
  },

  // 🧊 Iced Drinks (Muzli ichimliklar)
  {
    slug: "iced-matcha-latte",
    name: "Iced Matcha Latte",
    description: "Yapon matcha choyi, muz va suli suti uygʻunligi.",
    priceUzs: 42000,
    volume: "400 ml · Muzli",
    category: "iced",
    tags: "iced dairy-free",
    imageUrl: "/images/iced-matcha.png",
    featured: true,
    sortOrder: 21,
  },
  {
    slug: "iced-americano",
    name: "Iced Americano",
    description: "Muzdek suv va boy kremli yangi espresso.",
    priceUzs: 29000,
    volume: "400 ml · Muzli",
    category: "iced",
    tags: "iced dairy-free",
    imageUrl: "/images/iced-americano.png",
    featured: false,
    sortOrder: 22,
  },
  {
    slug: "iced-latte",
    name: "Iced Latte",
    description: "Muz, sovuq sut va ikki hissa Mocha Italia espressosi.",
    priceUzs: 36000,
    volume: "400 ml · Muzli",
    category: "iced",
    tags: "iced dairy-free",
    imageUrl: "/images/caramel-latte.png",
    featured: false,
    sortOrder: 23,
  },
  {
    slug: "iced-caramel-macchiato",
    name: "Iced Caramel Macchiato",
    description: "Muzdek sut, karamel siropi va espresso qatlamlari.",
    priceUzs: 40000,
    volume: "400 ml · Muzli",
    category: "iced",
    tags: "iced dairy-free",
    imageUrl: "/images/caramel-frappe.jpg",
    featured: false,
    sortOrder: 24,
  },

  // 🥤 Frappé & Coolers
  {
    slug: "salted-caramel-frappe",
    name: "Salted Caramel Frappé",
    description:
      "Muz bilan aralashtirilgan shoʻr karamel, qaymoqli krem va karamel sousi.",
    priceUzs: 44000,
    volume: "400 ml · Muzli",
    category: "frappe",
    tags: "iced",
    imageUrl: "/images/caramel-frappe.jpg",
    featured: true,
    sortOrder: 25,
  },
  {
    slug: "chocolate-fudge-frappe",
    name: "Chocolate Fudge Frappé",
    description: "Shokoladli muzli kokteyl, qaymoq va shokolad sousi.",
    priceUzs: 44000,
    volume: "400 ml · Muzli",
    category: "frappe",
    tags: "iced",
    imageUrl: "/images/black-forest-hot-choc.jpg",
    featured: false,
    sortOrder: 26,
  },
  {
    slug: "coffee-frappe",
    name: "Coffee Frappé",
    description: "Qahvali muzli frappé va ustida yengil qaymoq koʻpigi.",
    priceUzs: 42000,
    volume: "400 ml · Muzli",
    category: "frappe",
    tags: "iced",
    imageUrl: "/images/iced-americano.png",
    featured: false,
    sortOrder: 27,
  },
  {
    slug: "mango-passion-cooler",
    name: "Mango & Passion Fruit Cooler",
    description: "Mango va marakuyya mevali salqinlatuvchi muzli ichimlik.",
    priceUzs: 38000,
    volume: "400 ml · Muzli",
    category: "frappe",
    tags: "iced dairy-free",
    imageUrl: "/images/iced-matcha.png",
    featured: false,
    sortOrder: 28,
  },

  // 🥪 Toasties & Paninis (Toustlar)
  {
    slug: "cheese-tomato-toastie",
    name: "Cheese & Tomato Toastie",
    description:
      "Qizdirilgan xamirturushli non, eritilgan chedder pishlogʻi va qovurilgan pomidor.",
    priceUzs: 48000,
    volume: "1 porsiya · Issiq",
    category: "toasties",
    tags: "",
    imageUrl: "/images/cheese-tomato-toastie.jpg",
    featured: true,
    sortOrder: 29,
  },
  {
    slug: "four-cheese-toastie",
    name: "Four Cheese Toastie",
    description:
      "Toʻrt xil pishloq (chedder, motsarella, emmental va red lester) bilan qarsildoq toust.",
    priceUzs: 52000,
    volume: "1 porsiya · Issiq",
    category: "toasties",
    tags: "",
    imageUrl: "/images/cheese-tomato-toastie.jpg",
    featured: false,
    sortOrder: 30,
  },
  {
    slug: "tuna-melt-panini",
    name: "Tuna Melt Panini",
    description:
      "Tuna baligʻi, eritilgan chedder pishlogʻi va qarsildoq italyan paninisi.",
    priceUzs: 54000,
    volume: "1 porsiya · Issiq",
    category: "toasties",
    tags: "",
    imageUrl: "/images/cheese-tomato-toastie.jpg",
    featured: false,
    sortOrder: 31,
  },
  {
    slug: "mozzarella-pesto-panini",
    name: "Mozzarella & Pesto Panini",
    description:
      "Motsarella pishlogʻi, qovurilgan pomidor va reyhan pesto sousli panini.",
    priceUzs: 50000,
    volume: "1 porsiya · Issiq",
    category: "toasties",
    tags: "",
    imageUrl: "/images/cheese-tomato-toastie.jpg",
    featured: false,
    sortOrder: 32,
  },

  // 🥐 Bakery & Pastries (Pishiriqlar)
  {
    slug: "pain-au-chocolat",
    name: "Pain au Chocolat",
    description:
      "Qarsildoq qatlamli sariyogʻli xamir ichida toʻq Belgiya shokoladi.",
    priceUzs: 24000,
    volume: "1 dona",
    category: "bakery",
    tags: "",
    imageUrl: "/images/pain-au-chocolat.jpg",
    featured: true,
    sortOrder: 33,
  },
  {
    slug: "blueberry-muffin",
    name: "Blueberry Muffin",
    description:
      "Yangi chernika rezavorlari va yumshoq oʻzakka ega klassik mafin.",
    priceUzs: 25000,
    volume: "1 dona",
    category: "bakery",
    tags: "",
    imageUrl: "/images/blueberry-muffin.jpg",
    featured: true,
    sortOrder: 34,
  },
  {
    slug: "festive-spice-muffin",
    name: "Festive Spice Muffin",
    description:
      "Dolchin, muskat va qarsildoq qishki qirindili yumshoq bayram mafini.",
    priceUzs: 26000,
    volume: "1 dona · Qishki",
    category: "bakery",
    tags: "",
    imageUrl: "/images/festive-spice-muffin.jpg",
    featured: false,
    sortOrder: 35,
  },
  {
    slug: "butter-croissant",
    name: "Sariyogʻli Kruassan",
    description: "Qarsildoq qatlamli yangi pishirilgan fransuz kruassani.",
    priceUzs: 22000,
    volume: "1 dona",
    category: "bakery",
    tags: "",
    imageUrl: "/images/butter-croissant.png",
    featured: false,
    sortOrder: 36,
  },
  {
    slug: "almond-croissant",
    name: "Bodomli Kruassan",
    description: "Bodom kremi va qovurilgan bodom boʻlaklari bilan kruassan.",
    priceUzs: 27000,
    volume: "1 dona",
    category: "bakery",
    tags: "",
    imageUrl: "/images/butter-croissant.png",
    featured: false,
    sortOrder: 37,
  },
  {
    slug: "cinnamon-bun",
    name: "Cinnamon Bun",
    description: "Dolchinli shirin oʻrama va yengil glazur bilan bulochka.",
    priceUzs: 26000,
    volume: "1 dona",
    category: "bakery",
    tags: "",
    imageUrl: "/images/pain-au-chocolat.jpg",
    featured: false,
    sortOrder: 38,
  },
  {
    slug: "triple-chocolate-brownie",
    name: "Triple Chocolate Brownie",
    description: "Uch xil shokoladli yumshoq va boy taʼmli brauni.",
    priceUzs: 28000,
    volume: "1 dona",
    category: "bakery",
    tags: "",
    imageUrl: "/images/festive-spice-muffin.jpg",
    featured: false,
    sortOrder: 39,
  },
  {
    slug: "double-chocolate-cookie",
    name: "Double Chocolate Cookie",
    description: "Ikki hissa shokolad boʻlakchali yumshoq pechonye.",
    priceUzs: 20000,
    volume: "1 dona",
    category: "bakery",
    tags: "",
    imageUrl: "/images/blueberry-muffin.jpg",
    featured: false,
    sortOrder: 40,
  },
];

export const INITIAL_BRANCHES = [
  {
    slug: "markaziy-kafe",
    name: "Markaziy Kafe (Namuna)",
    address: "Toshkent sh., Yunusobod tumani (namuna manzil)",
    hours: "08:00 – 23:00",
    features: "Ochiq · Wi-Fi · Olib ketish",
    badgeText: "Ochiq · Olib ketish",
    sortOrder: 1,
  },
  {
    slug: "bogishamol-kafe",
    name: "Bogʻishamol Kafe (Namuna)",
    address: "Toshkent sh., Mirzo Ulugʻbek tumani (namuna manzil)",
    hours: "08:30 – 22:30",
    features: "Ochiq · Yozgi terrasa",
    badgeText: "Ochiq · Terrasa",
    sortOrder: 2,
  },
  {
    slug: "chilonzor-kafe",
    name: "Chilonzor Kafe (Namuna)",
    address: "Toshkent sh., Chilonzor tumani (namuna manzil)",
    hours: "09:00 – 22:00",
    features: "Ochiq · Tez olib ketish",
    badgeText: "Ochiq · Tez olib ketish",
    sortOrder: 3,
  },
];

export async function seedDatabase() {
  for (const item of INITIAL_PRODUCTS) {
    await db
      .insert(products)
      .values(item)
      .onConflictDoUpdate({
        target: products.slug,
        set: item,
      });
  }

  for (const branch of INITIAL_BRANCHES) {
    await db
      .insert(branches)
      .values(branch)
      .onConflictDoUpdate({
        target: branches.slug,
        set: branch,
      });
  }
}

if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log("Seeded products and branches successfully.");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Failed to seed database:", err);
      process.exit(1);
    });
}
