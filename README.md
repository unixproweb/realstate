# Altura — Luxury Real Estate (demo)

Vite + React + TypeScript + Tailwind CSS + Framer Motion + Lenis.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
```

- `src/data/properties.ts` — demonstration listings, locations, agents and services (all fictional).
- `src/data/filters.ts` — search filter logic.
- `src/components/` — Nav, Hero, Collection, Featured, Expertise, Locations, Search, About, Contact, Footer, PropertyDetail, Plans (floor plan + map), InquiryForm.
- `public/media/` — hero video and stills extracted from it. Replace with your own photography.
- Contact details in `src/components/Contact.tsx` are placeholders; forms do not submit anywhere — connect `InquiryForm` to your backend/CRM.
- Open a property directly with `#<property-id>`, e.g. `#casa-cumbre`.
