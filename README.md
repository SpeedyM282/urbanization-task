# Geo Dashboard

Mini geo dashboard web ilovasi — obyektlarni xaritada boshqarish uchun.

## Demo

> Netlify yoki Vercel orqali deploy qilgandan so'ng bu yerga link qo'shing.

## Xususiyatlar

- **Dashboard** — Jami, aktiv obyektlar va polygonlar statistikasi
- **Xarita (Leaflet + OpenStreetMap)** — Barcha obyektlar marker sifatida ko'rsatiladi, marker bosilganda popup chiqadi
- **Xaritadan koordinata tanlash** — Form ochilganda xaritaga bosib lat/lng kiritish mumkin
- **Qo'shish / Tahrirlash formasi** — Validatsiya bilan
- **Jadval** — Qidiruv (debounced), pagination, delete, edit
- **Dark mode** — Toggle button bilan
- **Responsive design** — Mobil va desktop uchun

## Texnologiyalar

| Texnologiya | Maqsad |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool |
| Tailwind CSS v3 | Styling |
| Zustand | State management (persist middleware) |
| Leaflet / react-leaflet | Xarita |
| Lucide React | Ikonlar |

## Setup va Run

```bash
# 1. Dependencylarni o'rnatish
npm install

# 2. Development serverni ishga tushirish
npm run dev

# 3. Production build
npm run build

# 4. Build ni preview qilish
npm run preview
```

Ilova `http://localhost:5173` da ochiladi.

## Loyiha tuzilmasi

```
src/
  components/
    dashboard/   # StatsCards
    form/        # ObjectForm (qo'shish/tahrirlash)
    map/         # MapView (Leaflet)
    table/       # ObjectTable (jadval, qidiruv, pagination)
    ui/          # Card, Badge (reusable komponentlar)
  data/          # Boshlang'ich statik ma'lumotlar
  hooks/         # useDebounce
  store/         # Zustand store
  types/         # TypeScript interfeyslari
  utils/         # cn() helper
```

## Deploy (Netlify)

```bash
npm run build
# dist/ papkasini Netlify ga drag-and-drop qiling
# yoki netlify-cli orqali:
npx netlify deploy --prod --dir=dist
```
