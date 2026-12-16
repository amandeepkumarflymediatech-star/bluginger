# Blu Ginger Indian Restaurant — Next.js Website

Migrated from `https://durable-springgreen-hummingbird-38.hostingersite.com/` into a full-stack Next.js App Router (TypeScript + Tailwind CSS + MySQL + Nodemailer) application.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure:
   - **MySQL (`MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE` or `DATABASE_URL`)**
   - **Nodemailer SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_RECIPIENT_EMAIL`, `BOOKING_RECIPIENT_EMAIL`)**
   - **Admin Credentials (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`)**
3. Optionally import `database/schema.sql` into MySQL (the app also auto-creates missing tables on first DB query).
4. Start development or production:
   ```bash
   npm run dev
   # or
   npm run typecheck && npm run build && npm run start
   ```

## Features Added

- **Nodemailer Emails + MySQL Persistence**
  - `/contact-us` (`POST /api/contact`): Validates and saves enquiries in `contact_enquiries`, emails the restaurant + sends confirmation to the guest.
  - `/book-a-table` (`POST /api/book`): Full reservation form (date, time, guests, indoor/patio seating, dietary requests) saved to `table_bookings`, emailing both restaurant and guest.
- **Dynamic Blogs (`/blog`, `/blog/[slug]`)**
  - Published posts stored in MySQL `blogs` with per-post SEO metadata (`seo_title`, `seo_description`, `og_image`, `canonical_url`, `robots`) and `BlogPosting` JSON-LD, automatically included in `/sitemap.xml`.
- **Dynamic SEO Management (`seo_metadata`)**
  - Every page reads dynamic overrides from MySQL `seo_metadata` via `buildDynamicPageMetadata()` and `JsonLd.tsx`, falling back cleanly to the migrated WordPress SEO defaults.
- **Global Header & Footer Script Injection (`site_settings`)**
  - Paste Google Tag Manager, GA4, Meta Pixel, verification tags, or chat widgets in `/admin` → **Global Header & Footer Scripts**; injected globally into `<head>` and footer via `GlobalScriptsRunner`.
- **Admin Panel (`/admin`, `/admin/login`)**
  - Protected with signed HTTP-only HMAC session cookies (`bg_admin_session`).
  - Manage Blogs, Dynamic Page SEO, Global Header/Footer Scripts, and Table Bookings / Contact Enquiries.
