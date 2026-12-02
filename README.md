# MarkDitoAdCreative.com

Personal site for Mark Dito. Static [Astro](https://astro.build) site, "Espresso" design, deployed on Vercel.

## Run it
```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy (Vercel)
Import this repo at vercel.com/new. Vercel detects Astro; no settings needed. Then add the domain under Project → Settings → Domains and point DNS where Vercel says.

## Where things live
- `src/config.ts`: booking links, contact email, playbook form action, brand list. **Fill in the TODOs here.**
- `src/pages/`: one file per page (home, work, case studies, philosophy, flywheel, book).
- `src/data/videos.ts`: the ad reel. Add `embed: 'https://player.vimeo.com/video/123'` to any video to stream it from Vimeo/Cloudflare instead of the local file.
- `public/videos`, `public/posters`: web-size video copies (540p H.264, ~5-14 MB each) and their still frames.
- `public/downloads/the-creative-flywheel.pdf`: the free playbook (replace when the final version is ready).
- `src/styles/global.css`: colors and type (Nanohana yellow #EDC95E, Sora sky #A7BFDD, espresso #1E150E).

## Still to fill in
- Booking links (Cal.com or Calendly) in `src/config.ts`. Until then the Book page sends an email request.
- Contact email (`hello@markditoadcreative.com` is a placeholder).
- Email tool for the playbook form. Until then, submitting reveals the PDF download.
- Testimonials (section not shown yet), The Vibit title and dates.
