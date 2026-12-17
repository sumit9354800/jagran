# Divine Melodies by Mayank

Next.js (App Router, TypeScript) website, classic design.

## Chalane ke liye

Node.js 20.9 ya usse naya chahiye.

```bash
npm install
npm run dev
```

Phir http://localhost:3000 kholiye.

## Live karne se pehle

1. `lib/site.ts` mein `bookingContact`, `phoneDisplay`, `phoneE164` aur `email` check kijiye. Ye purani website se aaye hain. WhatsApp enquiry isi number par jaati hai.
2. `.env.example` ko `.env.local` naam se copy karke apna domain daaliye. Vercel par yahi `NEXT_PUBLIC_SITE_URL` Environment Variables mein daaliye.

## Vercel par daalna

Folder ko GitHub repo mein push kijiye, vercel.com par "Add New Project" se repo chuniye aur Deploy dabaiye. Koi aur setting nahi chahiye.

## Kya kahan badle

| Kya | Kahan |
| --- | --- |
| Phone, email, services, video aur photo ke naam | `lib/site.ts` |
| Asli reviews (daalte hi home page par section dikhega) | `REVIEWS` in `lib/site.ts` |
| Home page ka text | `app/page.tsx` |
| Rang aur fonts | `app/globals.css` ke shuru mein |
| Photos | `public/images` |
| Videos | `public/videos` |
