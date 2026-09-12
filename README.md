# 💼 Portfolio Website

**🌐 [Visit Portfolio](https://om.teamparadox.in)**

> **Copyright © 2026 Tripcoded. All rights reserved.**
>
> This is a proprietary portfolio project. The content, concepts, visual design, branding, layout, copy, source code, and other original material in this repository belong to **Tripcoded**. Copying, reproducing, adapting, redistributing, republishing, or using any part of this project without prior written permission is strictly prohibited and is not permitted.

A modern, fully responsive portfolio website built with [Next.js](https://nextjs.org), [TypeScript](https://www.typescriptlang.org/), and [Tailwind CSS](https://tailwindcss.com/). It features smooth animations, dark/light theme support, and sections for projects, skills, experience, education, and certificates.

## ✨ Features

- **Responsive Design** - Optimized for all screen sizes and devices
- **Dark/Light Theme** - Toggle between dark and light modes with persistent preferences
- **Smooth Animations** - Page reveal and component reveal animations for polished UX
- **Project Showcase** - Display your professional projects with descriptions
- **Tech Stack Section** - Highlight your technical skills and technologies
- **Education & Certificates** - Showcase your qualifications and achievements
- **Contact Section** - Easy way for visitors to get in touch
- **Performance Optimized** - Built with Next.js for fast load times and SEO

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org) 15+ with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: Custom reveal animations
- **Theme**: System-aware dark/light mode support

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
└── components/
    ├── About.tsx            # About section
    ├── Certificates.tsx     # Certificates showcase
    ├── Contact.tsx          # Contact form/section
    ├── education.tsx        # Education section
    ├── Footer.tsx           # Footer component
    ├── Hero.tsx             # Hero section
    ├── Navbar.tsx           # Navigation bar
    ├── PageReveal.tsx       # Page entrance animation
    ├── Projects.tsx         # Projects showcase
    ├── Reveal.tsx           # Component reveal animation
    ├── TechStack.tsx        # Technical skills section
    ├── Themeprovider.tsx    # Theme context provider
    └── ThemeToggle.tsx      # Dark/light theme toggle
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17+ or later
- npm, yarn, pnpm, or bun

### Installation & Development

1. **Install dependencies**:
```bash
npm install
# or, if you prefer scripts
npm run install
# or
yarn install
# or
pnpm install
# or
bun install
```

2. **Run the development server**:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

3. **Open in browser**:
Navigate to [http://localhost:3000](http://localhost:3000) to see your portfolio.

The page will auto-update as you edit files. TypeScript provides type safety across your components.

### Environment Variables

Create a `.env.local` file in the project root if you want the contact form to send emails:

```env
GMAIL_USER=yourgmail@gmail.com
GMAIL_APP_PASSWORD=your-16-digit-app-password
CONTACT_RECEIVER_EMAIL=yourgmail@gmail.com
```

## 📦 Available Scripts

- `npm run dev` - Start development server with hot reloading
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run lint` - Run ESLint to check code quality

## 🎨 Customization

### Adding Content

1. **Edit Components**: Modify component files in `src/components/` to customize sections
2. **Update Styles**: Use Tailwind CSS classes for styling
3. **Add Images**: Place images in the `public/` directory
4. **Add Certificates**: Upload certificate PDFs/images to `public/certificates/`

### Theme Configuration

The project uses Tailwind CSS for responsive design. Customize theme colors and styles in `tailwind.config.ts`.

## 🚀 Deployment

### Deploy on Vercel (Recommended)

The easiest way to deploy:

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Import the repository to [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and configure the build settings
4. Your site will be live in minutes!

Check [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more deployment options.

## 📚 Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - Features and API
- [Tailwind CSS](https://tailwindcss.com/docs) - Utility-first CSS
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Type safety
- [App Router Guide](https://nextjs.org/docs/app) - Next.js routing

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

