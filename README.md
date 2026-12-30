# 💼 Portfolio Website

**🌐 [Visit Portfolio](https://om.teamparadox.in)**

> **Copyright © 2026 Tripcoded. All rights reserved.**
>
> This is a proprietary portfolio project. The content, concepts, visual design, branding, layout, copy, source code, and other original material in this repository belong to **Tripcoded**. Copying, reproducing, adapting, redistributing, republishing, or using any part of this project without prior written permission is strictly prohibited.

A modern, fully responsive portfolio for **Om Abhishek Tripathi**, built with [Next.js](https://nextjs.org), [React](https://react.dev), [TypeScript](https://www.typescriptlang.org/), and [Tailwind CSS](https://tailwindcss.com). It includes smooth page transitions, reveal animations, system-aware theming, project showcases, open-source contributions, certificates, a contact form, and an interactive portfolio assistant.

## ✨ Features

- **Responsive design** — Optimized for mobile, tablet, and desktop screens
- **Theme support** — Persistent light and dark themes with system preference awareness
- **Motion-rich interface** — Page reveals, scroll animations, spotlight cards, and smooth scrolling
- **Portfolio sections** — About, experience, technical skills, projects, open-source contributions, education, certificates, and contact
- **Project showcases** — Live demo and source-code links with technology tags and preview images
- **ARIA assistant** — Interactive chat prompts with optional ElevenLabs text-to-speech
- **Contact API** — Server-side email delivery with Nodemailer and Gmail
- **SEO ready** — Next.js metadata, sitemap, robots configuration, and favicon

## 🛠️ Tech Stack

- **Framework:** Next.js 16 with App Router
- **UI:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Theme:** `next-themes`
- **Email:** Nodemailer
- **Voice:** ElevenLabs text-to-speech API

## 📁 Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── contact/route.ts  # Gmail contact-form endpoint
│   │   └── tts/route.ts      # ElevenLabs text-to-speech endpoint
│   ├── globals.css           # Global styles and theme variables
│   ├── layout.tsx            # Root layout and metadata
│   └── page.tsx              # Portfolio page composition
├── components/
│   ├── AriaBot.tsx           # Interactive portfolio assistant
│   ├── Contributions.tsx     # Open-source contribution section
│   ├── Experience.tsx        # Professional experience
│   ├── Projects.tsx          # Featured project cards
│   └── ...                   # Shared sections and UI effects
public/
├── certificates/             # Certificate PDFs and images
├── *.png                     # Project and profile assets
├── robots.txt                # Search crawler rules
└── sitemap.xml               # Search engine sitemap
scripts/
└── install.mjs               # Dependency installation helper
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm (recommended)

### Installation

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Changes to source files update automatically.

### Environment Variables

Configure `.env.local` for the contact form and portfolio voice assistant:

```env
GMAIL_USER=yourgmail@gmail.com
GMAIL_APP_PASSWORD=your-16-digit-app-password
CONTACT_RECEIVER_EMAIL=yourgmail@gmail.com
ELEVENLABS_API_KEY=your-elevenlabs-api-key
```

- `GMAIL_USER` — Gmail account used to authenticate and send mail
- `GMAIL_APP_PASSWORD` — Gmail app password, not the normal account password
- `CONTACT_RECEIVER_EMAIL` — Optional; defaults to `GMAIL_USER`
- `ELEVENLABS_API_KEY` — API key used by the ARIA text-to-speech endpoint

## 📦 Available Scripts

- `npm run dev` — Start the development server
- `npm run build` — Create an optimized production build
- `npm start` — Serve the production build
- `npm run lint` — Run ESLint
- `npm run install` — Run the custom dependency installation helper

## 🎨 Customization

- Edit portfolio content in `src/components/`
- Update global colors and theme variables in `src/app/globals.css`
- Replace project and profile images in `public/`
- Add certificate files under `public/certificates/`
- Update title, description, favicon, robots, and sitemap settings in `src/app/layout.tsx` and `public/`

## 🚀 Deployment

### Deploy on Vercel (Recommended)

1. Push the repository to GitHub
2. Import the project into Vercel
3. Add the environment variables under **Project Settings → Environment Variables**
4. Deploy the project

Check the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for other hosting providers.

## ⚠️ Copyright & Permissions

**Copyright © 2026 Tripcoded. All rights reserved.**

This project is **proprietary and not open source**. No permission is granted to copy, clone, scrape, reproduce, modify, publish, distribute, sell, or reuse this repository or any part of it without prior written authorization from Tripcoded.

This restriction applies to, among other things:

- Portfolio content, written copy, project descriptions, and other original material
- The visual design, layout, user experience, interactions, and branding
- The underlying ideas, structure, source code, components, and implementation
- Personal or commercial derivative works, templates, or substantially similar copies

Please do not use this project as the basis for another portfolio, website, template, or product without written permission. Unauthorized use may result in takedown requests or other legal action. Contact Tripcoded before using, adapting, or redistributing any part of this project.

---

**Built by Om Abhishek Tripathi / Tripcoded** | [GitHub](https://github.com/tripcoded) | [Portfolio](https://om.teamparadox.in)

