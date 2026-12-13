# Sri Jayabhoomi Infra Developers (Vihanga)

React + Vite frontend for Sri Jayabhoomi Infra Developers' Mancherial-area plotted developments (**Luxettipet**, **Mandamarri**, and **Bhimaram**).

## Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Create production build in dist/
npm run build

# Preview the production build locally
npm run preview
```

## Routes

- `/` — Home
- `/about` — About Us
- `/venture` — Our Ventures (`#luxettipet`, `#mandamarri`, `#bhimaram` hash anchors)
- `/contact` — Contact & Enquiry Form (supports `?venture=<slug>` preselection)

## Static Hosting & SPA Fallback

This application uses `BrowserRouter` for client-side routing. When deploying `dist/` to a static host (Netlify, Vercel, Nginx, Apache, S3/CloudFront, etc.), configure an **SPA fallback** that serves `index.html` for all unknown paths (such as `/about`, `/venture`, and `/contact`) so direct navigation and browser refreshes work without 404 errors.

## Pending Google Forms Integration

Online enquiry submission is intentionally deferred in Phase 1:

- `src/pages/Contact/EnquiryForm.jsx` validates inputs client-side, prevents network requests and data storage, preserves user input, and displays a notice that online enquiries are not available yet.
- The `handleSubmit` function in `EnquiryForm.jsx` is the single integration entry point for wiring the future Google Forms → Google Sheets endpoint and field IDs.
