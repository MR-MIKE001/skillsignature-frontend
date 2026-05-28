# SkillSignature — Frontend

The official frontend for the **SkillSignature** verified developer portfolio platform.

Built with **Next.js 14** (App Router), **TypeScript**, and **Tailwind CSS**.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- The SkillSignature .NET 8 backend running on `http://localhost:5000`

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.local.example .env.local
# Edit .env.local and set NEXT_PUBLIC_API_URL to your backend URL

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # 🏠 Landing page (SEO optimised)
│   ├── auth/
│   │   ├── login/          # Sign in
│   │   └── signup/         # Create account
│   ├── dashboard/          # Developer dashboard
│   ├── profile/            # Profile management
│   ├── projects/           # Projects list + submit new
│   ├── directory/          # Public developer directory
│   └── admin/              # Admin panel (restricted)
│       ├── developers/     # Manage developers
│       └── projects/       # Review project submissions
├── components/
│   ├── landing/            # Landing page sections
│   ├── layout/             # AppLayout + AuthLayout
│   └── ui/                 # Reusable UI components
├── lib/
│   ├── api.ts              # Axios API client
│   ├── auth-context.tsx    # Auth state (React Context)
│   ├── seo.ts              # SEO metadata helper
│   └── utils.ts            # Utilities
├── styles/
│   └── globals.css         # Tailwind + custom styles
└── types/
    └── index.ts            # TypeScript types (matches backend DTOs)
```

---

## 🔑 Environment Variables

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:5000` |
| `NEXT_PUBLIC_SITE_URL` | Production site URL (for SEO) | `https://skillsignature.dev` |

---

## 🔐 Authentication

- JWT stored in cookies (`ss_token`, `ss_user`)
- Auto-redirect based on role: Admin → `/admin`, Developer → `/dashboard`
- Unauthenticated users accessing protected routes are redirected to `/auth/login`

---

## 📦 Key Dependencies

| Package | Purpose |
|---|---|
| `next` | React framework with App Router |
| `tailwindcss` | Utility-first CSS |
| `axios` | HTTP client |
| `react-hook-form` | Form management + validation |
| `react-hot-toast` | Toast notifications |
| `lucide-react` | Icon library |
| `js-cookie` | Cookie management |

---

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

---

## ✅ SEO Features

- Full `<Metadata>` on every page
- OpenGraph + Twitter Card tags
- JSON-LD structured data (Organization, SoftwareApplication, FAQPage)
- `sitemap.xml` auto-generated
- `robots.txt` configured (protects private routes)
- Semantic HTML throughout (nav, main, article, section, etc.)
- Skip-to-content accessibility link
- `rel="canonical"` on all pages
