# Kopi Langit - Landing Page

Landing page untuk kedai kopi Kopi Langit di Bandung, dibangun dengan Next.js
App Router, TypeScript, dan Tailwind CSS. Output berupa static export yang
bisa dihosting di Vercel atau hosting statis lain.

Live demo: https://kopi-langit-landing-v2.vercel.app

## Fitur

- Desain dark coffee dengan palet coklat gelap dan cream
- Menu 12 item dalam 3 kategori, data terpusat di `src/lib/menu.ts`
- Tombol WhatsApp melayang untuk reservasi
- Section masalah, solusi, social proof, lokasi, CTA, dan FAQ
- Animasi Framer Motion dan ikon Lucide
- Responsif, mobile-first

## Tech Stack

- Next.js 14 (App Router, static export)
- TypeScript
- Tailwind CSS 3
- Framer Motion
- Lucide React

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk build production:

```bash
npm run build
```

Hasil static export ada di folder `out/`.

## Environment Variables

Lihat `.env.example` untuk variabel yang dipakai, antara lain
`NEXT_PUBLIC_WHATSAPP_NUMBER` dan `NEXT_PUBLIC_GOOGLE_MAPS_URL`.

## Tes dan Build

```bash
npm test
npx tsc --noEmit
npm run build
```

Tes memakai `node:test` bawaan Node.js dan memeriksa struktur serta format
harga data menu di `src/lib/menu.ts`. CI di `.github/workflows/ci.yml`
menjalankan tes, pemeriksaan TypeScript, dan build pada setiap push dan pull
request.

## Struktur

- `src/app/` - layout dan halaman utama
- `src/components/sections/` - Hero, Problem, Solution, Menu, SocialProof,
  Location, CTA, FAQ, Footer
- `src/components/shared/` - Navbar dan WhatsAppButton
- `src/components/ui/` - badge, button, card
- `src/lib/` - data menu dan utilitas class name
- `tests/` - tes data menu

## License

MIT. Lihat file [LICENSE](LICENSE).
