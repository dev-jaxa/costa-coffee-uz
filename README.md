<div align="center">
  <img src="./assets/banner.svg" alt="Costa Coffee Uzbekistan Terminal Banner" width="100%" />
</div>

<br />

<!-- Quick Connect & Live Bar -->
<div align="center">
  <a href="https://costa-coffee-uz.vercel.app">
    <img src="https://img.shields.io/badge/Live_Demo-costa--coffee--uz.vercel.app-0D1117?style=for-the-badge&logo=vercel&logoColor=34D399" alt="Live Demo" />
  </a>
  <a href="https://github.com/dev-jaxa/costa-coffee-uz">
    <img src="https://img.shields.io/badge/Repo-costa--coffee--uz-0D1117?style=for-the-badge&logo=github&logoColor=38BDF8" alt="GitHub Repo" />
  </a>
  <a href="https://turso.tech">
    <img src="https://img.shields.io/badge/Database-Turso_libSQL-0D1117?style=for-the-badge&logo=turso&logoColor=818CF8" alt="Turso Database" />
  </a>
</div>

<br />

<div align="center">
  <img src="./assets/divider.svg" alt="" width="100%" />
</div>

### `❯ cat ~/about/costa-coffee-uz.json`

```json
{
  "name": "costa-coffee-uz",
  "title": "Costa Coffee Uzbekistan",
  "author": "@dev-jaxa",
  "liveUrl": "https://costa-coffee-uz.vercel.app",
  "features": [
    "40+ Costa Coffee ichimlik, toust va pishiriqlar menyusi",
    "Hajm, sut turi (Classic, Kokos, Oat, Almond, Free-lactose) va siroplar",
    "Telefon raqami + SMS tasdiqlash kodi va parol orqali autentifikatsiya",
    "Savat, olib ketish / yetkazib berish va buyurtmalar tarixi",
    "60fps Canvas qor animatsiyasi va kun vaqtiga mos kombo takliflar"
  ],
  "status": "Deployed & Live on Vercel"
}
```

<div align="center">
  <img src="./assets/divider.svg" alt="" width="100%" />
</div>

### `❯ ls ~/tech-stack/`

<div align="center">

**`Frontend & Animations`**

![Next.js](https://img.shields.io/badge/Next.js_16-0D1117?style=for-the-badge&logo=nextdotjs&logoColor=F8FAFC)
![TypeScript](https://img.shields.io/badge/TypeScript-0D1117?style=for-the-badge&logo=typescript&logoColor=38BDF8)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-0D1117?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Motion](https://img.shields.io/badge/Motion-0D1117?style=for-the-badge&logo=framer&logoColor=818CF8)

**`Backend & Database`**

![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-0D1117?style=for-the-badge&logo=drizzle&logoColor=34D399)
![Turso](https://img.shields.io/badge/Turso_libSQL-0D1117?style=for-the-badge&logo=turso&logoColor=34D399)
![REST API](https://img.shields.io/badge/Next_API_Routes-0D1117?style=for-the-badge&logo=nodedotjs&logoColor=34D399)

**`Deploy & Workflow`**

![Vercel](https://img.shields.io/badge/Vercel-0D1117?style=for-the-badge&logo=vercel&logoColor=F8FAFC)
![Git](https://img.shields.io/badge/Git-0D1117?style=for-the-badge&logo=git&logoColor=F97316)
![GitHub](https://img.shields.io/badge/GitHub-0D1117?style=for-the-badge&logo=github&logoColor=F8FAFC)

</div>

<div align="center">
  <img src="./assets/divider.svg" alt="" width="100%" />
</div>

### `❯ ./run_local.sh`

```bash
$ git clone https://github.com/dev-jaxa/costa-coffee-uz.git && cd costa-coffee-uz
$ npm install
$ cp .env.example .env.local   # TURSO_DATABASE_URL va TURSO_AUTH_TOKEN ni kiriting
$ npm run db:push && npm run db:seed
$ npm run dev
```

<div align="center">
  <img src="./assets/divider.svg" alt="" width="100%" />
</div>

<div align="center">
  <a href="https://costa-coffee-uz.vercel.app">
    <img src="./assets/footer.svg" alt="Terminal Footer" width="100%" />
  </a>
</div>
