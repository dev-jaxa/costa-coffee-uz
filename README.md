<div align="center">

# ☕ costa-coffee-uz

**Costa Coffee Uzbekistan — Zamonaviy qishki qahva buyurtma veb-ilovasi**

<br />

<a href="https://costa-coffee-uz.vercel.app">
  <img src="https://img.shields.io/badge/Live_Demo-costa--coffee--uz.vercel.app-6B1831?style=for-the-badge&logo=vercel&logoColor=FFFFFF" alt="Live Demo on Vercel" />
</a>
<a href="https://github.com/dev-jaxa/costa-coffee-uz">
  <img src="https://img.shields.io/badge/GitHub-dev--jaxa%2Fcosta--coffee--uz-0D1117?style=for-the-badge&logo=github&logoColor=F2E2DA" alt="GitHub Repo" />
</a>
<a href="https://turso.tech">
  <img src="https://img.shields.io/badge/Database-Turso_libSQL-0D1117?style=for-the-badge&logo=turso&logoColor=4FF8D2" alt="Turso DB" />
</a>

</div>

---

### `❯ cat ~/about/costa-coffee-uz.json`

```json
{
  "project": "costa-coffee-uz",
  "brand": "Costa Coffee Uzbekistan",
  "stack": ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Motion", "Drizzle ORM", "Turso"],
  "features": [
    "40+ Costa Coffee ichimlik, toust va pishiriqlar menyusi",
    "Hajm, sut turi (Classic, Kokos, Oat, Almond, Free-lactose) va siroplar",
    "Telefon raqami + SMS tasdiqlash kodi va parol orqali autentifikatsiya",
    "Savat, olib ketish / yetkazib berish va real-time buyurtmalar tarixi",
    "60fps Canvas qor animatsiyasi va kun vaqtiga mos kombo takliflar"
  ],
  "live": "https://costa-coffee-uz.vercel.app"
}
```

---

### `❯ ls ~/tech-stack/`

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js_16-0D1117?style=for-the-badge&logo=nextdotjs&logoColor=FFFFFF)
![TypeScript](https://img.shields.io/badge/TypeScript-0D1117?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-0D1117?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Motion](https://img.shields.io/badge/Motion-0D1117?style=for-the-badge&logo=framer&logoColor=F2E2DA)
![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-0D1117?style=for-the-badge&logo=drizzle&logoColor=C5F74F)
![Turso](https://img.shields.io/badge/Turso-0D1117?style=for-the-badge&logo=turso&logoColor=4FF8D2)
![Vercel](https://img.shields.io/badge/Vercel-0D1117?style=for-the-badge&logo=vercel&logoColor=FFFFFF)

</div>

---

### `❯ bash ./run-local.sh`

```bash
# 1. Repozitoriyni yuklab olish
git clone https://github.com/dev-jaxa/costa-coffee-uz.git
cd costa-coffee-uz

# 2. Paketlarni o'rnatish
npm install

# 3. Turso bazasiga ulash (.env.local)
cp .env.example .env.local
# TURSO_DATABASE_URL va TURSO_AUTH_TOKEN ni kiriting

# 4. Sxemani push qilish va menyuni yuklash
npm run db:push && npm run db:seed

# 5. Serverni ishga tushirish
npm run dev
```

---

<div align="center">
  <a href="https://costa-coffee-uz.vercel.app">
    <img src="https://img.shields.io/badge/🚀_Saytni_ochish-costa--coffee--uz.vercel.app-6B1831?style=for-the-badge" alt="Open Costa Coffee Uzbekistan" />
  </a>
</div>
