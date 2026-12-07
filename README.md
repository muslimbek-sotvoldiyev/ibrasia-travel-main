# IBRASIA TRAVEL — frontend-only sayt

Backend yo'q. Barcha matn, rasm, video, narx va aloqa ma'lumotlari bitta manbadan olinadi: `src/lib/defaults.ts` (boshlang'ich), `public/content.json` (nashr etilgan) va `/admin` (tahrirlash paneli).

## Ishga tushirish
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # dist/ — istalgan hostingga yuklang

## Admin (login + parol)
- `/admin` — oddiy panel: **Matnlar · Rasmlar · Joylar va turlar · Videolar · Nashr**.
- `/admin/full` — kengaytirilgan panel (kun-ma-kun dastur, narxga kiradi, FAQ, sharhlar).
- Login/parol: `.env` faylida `VITE_ADMIN_USER`, `VITE_ADMIN_PASSWORD` (namuna: `.env.example`; standart: `admin` / `ibrasia2026` — albatta almashtiring).
- Backend yo'q, shuning uchun login faqat panelni yashiradi. O'zgarishlar shu brauzerda saqlanadi va saytga `content.json` yuklab olinib hostingga qo'yilgach chiqadi.

## Kontentni tahrirlash
1. `/admin` sahifasini oching, hamma narsani o'zgartiring (UZ + EN + PL).
2. «content.json yuklab olish» → faylni `public/content.json` (yoki hosting ildiziga) qo'ying.
3. Qayta build shart emas — fayl almashsa, hamma yangi kontentni ko'radi.
Admin o'zgarishlari faqat o'sha brauzerda (chernovik) saqlanadi, shuning uchun /admin parol talab qilmaydi va saytni buzolmaydi.

## Formalar
Webhook URL (Admin → Umumiy) bo'sh bo'lsa — WhatsApp tayyor xabar bilan ochiladi. Google Sheets uchun Admin → Nashr qilish bo'limidagi kodni ishlating.

## Hosting
SPA marshrutlari uchun: `vercel.json`, `public/_redirects` (Netlify), `public/.htaccess` (Apache) tayyor.

## Tillar (UZ · EN · PL)
Sayt 3 tilda: o'zbekcha (lotin), inglizcha, polyakcha. Interfeys matnlari — `src/lib/i18n.ts`; boshlang'ich kontent tarjimalari — `src/lib/uz.ts`. Admin panelda har bir matn uchun UZ/EN/PL maydonlari bor. Tanlangan til brauzerda eslab qolinadi.

## Dark / Light rejim
Headerdagi quyosh/oy tugmasi. Boshlang'ich rejim — qurilma sozlamasi, keyin foydalanuvchi tanlovi (localStorage). Ranglar `src/index.css` dagi `--page / --surface / --fg / --chip` o'zgaruvchilarida.

## Video
- **Hero video**: mp4 ni `public/videos/hero.mp4` ga qo'ying → Admin → Bosh ekran → «Bosh ekran videosi» (`/videos/hero.mp4`). Vertikal (9:16) video kompyuterda telefon ramkasida, telefonda butun ekranda ko'rinadi. Telefon uchun alohida video ham berish mumkin.
- **Videolar bo'limi** (bosh ekrandan keyin): hozir faqat **vertikal (9:16)** videolar ko'rsatiladi — YouTube Shorts, Instagram Reels, TikTok yoki .mp4. Gorizontal videolar `src/components/Videos.tsx` da izohga olingan (qaytarish uchun izohni olib tashlang).
- Katta mp4 fayllar uchun H.264, ≤ 8 Mbit/s, 1080p tavsiya etiladi.
