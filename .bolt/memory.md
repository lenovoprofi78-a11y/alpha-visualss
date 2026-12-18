# Project memory

## Product intent & audience

- Single-page personal portfolio site for a professional video editor, brand "ALPHA VISUAL".
- Fully in Russian; audience: experts, entrepreneurs, and content creators seeking editing services (YouTube, Reels/Shorts, commercial).
- Sections: Hero, Portfolio gallery (category filters, with in-page video modal), Testimonials, Services, About, Work process (5 steps), Contacts. Testimonial content is explicit placeholder copy pending real quotes.
- Hero uses a two-column desktop layout: left = badge, headline, subtitle, buttons; right = vertical stack of 3 clickable "Results" cards. Showreel player block remains full-width below the grid.

## Brand personality & voice

- Premium, cinematic, editorial; confident expert tone.
- Russian copy; concise, high-impact headlines.

## Visual design & UX direction

- Dark theme: black/graphite backgrounds (cards `#0f0f17`), white typography; violet-to-blue gradients with electric-blue accents.
- Established patterns:
  - Gradient primary CTAs (`from-violet-600 to-blue-500`) with glow.
  - Dark glass cards: `rounded-2xl border border-white/10 bg-white/5 backdrop-blur`; hover violet glow/border accents; Reveal component for scroll-in fades.
  - Portfolio cards: hover scale-105 + brightness + dark overlay + Play icon; 16:9 cards padded p-5; bright text (gray-200) with text-shadow.
  - Services cards: gradient-border wrappers; compact min-height, flex-col justify-between.
  - Process: horizontal connector + arrows on lg, 2-col grid on md, vertical stack on mobile.
  - Body text ≥16px on mobile, leading-relaxed.
- Testimonials section (`src/components/sections/Testimonials.tsx`, `id="testimonials"`, between Portfolio and Services): heading label "ОТЗЫВЫ" + title "Что говорят клиенты"; responsive grid 1/2/3 cols; card = 5 violet-400 stars, placeholder quote, result badge (e.g. "+30% retention"), and a client row with a small circular avatar (`w-12 h-12 rounded-full object-cover`) next to name/role. Avatars come from an `avatar` field on each TESTIMONIALS object, currently `/avatar-1.jpg`–`/avatar-3.jpg` placeholders (files don't exist in public/ yet).
- Hero results cards: anchors (`target="_blank" rel="noopener noreferrer"`) with aspect-video thumbnail, centered Play icon, hover scale-105 + `border-violet-500/50`; gradient view-count text.
- Showreel: native HTML5 `<video>`, 16:9 rounded glow container, "SHOWREEL 2026" badge, large play button starts with sound, native controls, loops. Source: `/timeline_animation_final_compross.mp4`. Hero "Смотреть шоурил" CTA starts the on-page video.
- SEO: title "ALPHA VISUAL — Видеомонтаж для экспертов и брендов"; Russian meta description set.
- Smooth scrolling, scroll-triggered fade-ins, animated hero background, marquee strip, sticky glass header.
- Video portfolio uses replaceable thumbnail placeholders (Pexels imagery).

## Decisions, constraints & rationale

- Vite + React + Tailwind + lucide-react; `@/` path alias (per `.bolt/prompt`).
- All content centralized in one data/content file so placeholders (thumbnails, socials, testimonials, avatars) swap in one place.
- Telegram is the primary contact CTA; social links are placeholders pending real handles.
- User iterates via targeted refinement passes; existing sections must never be removed or renamed — colors, fonts, layout structure unchanged. Only the requested element changes; no other files touched unless asked. Applied to hero restructure, results-card upgrade, Testimonials addition, and Testimonials avatars.
- Results cards link to real videos: card 1 → Instagram reel (real URL), card 2 → Instagram reel (**placeholder URL still contains `ВАШ_КОД_2` — real link pending**), card 3 → YouTube. Thumbnails are `via.placeholder.com` images pending real assets. Figures ("900К+", "500K+", "17К+") are user-provided.
- Fixed a stray-character build error in Portfolio's click handler during the Testimonials pass; modal behavior untouched.
- Production build verified passing after avatar change; project feature-complete pending real assets.

## Open questions & assumptions

- Real Telegram handle, social links, portrait photo, and actual portfolio video links/thumbnails still needed from user.
- Pending from user: real Instagram reel URL for results card 2; real thumbnails for all three results cards; real testimonial quotes/names/roles; real avatar images at `/avatar-1.jpg`–`/avatar-3.jpg` in public/.
- Optional: attaching video URLs to portfolio gallery cards.
- Verify on-page MP4 playback across browsers/devices; loading performance unconfirmed.
- Confirm mobile presentation of hero results, two-column hero spacing vs. showreel on mid-size viewports, and Testimonials cards' (incl. avatar row) visual balance on mobile.