# Le Quang Long — Portfolio

A production-ready personal portfolio built with **Next.js 14**, **TypeScript**, **TailwindCSS**, **Framer Motion**, and **Three.js**.

## ✨ Features

- **3D Interactive Hero** — Three.js particle field, floating wireframe geometry, mouse-tracked camera
- **GitHub Projects** — Live fetch from GitHub API with fallback data
- **Skills Section** — Animated progress bars with category grouping
- **Experience Timeline** — Alternating animated timeline
- **Contact Form** — Full UI with validation and success state
- **Dark / Light Mode** — Persisted via localStorage
- **Loading Screen** — Boot sequence animation
- **Custom Cursor** — Smooth ring + dot cursor for desktop
- **Scroll Progress Bar** — Cyan gradient progress indicator
- **SEO Optimized** — Metadata, Open Graph, structured data
- **Fully Responsive** — Mobile-first design

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📦 Build for Production

```bash
npm run build
npm run start
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS |
| Animation | Framer Motion |
| 3D | Three.js + React Three Fiber |
| Fonts | Sora + JetBrains Mono (Google Fonts) |

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css        # Design system, CSS variables
│   ├── layout.tsx         # Root layout + SEO metadata
│   └── page.tsx           # Main page assembling sections
├── components/
│   ├── 3d/
│   │   └── Scene3D.tsx    # Three.js canvas scene
│   ├── layout/
│   │   ├── Navbar.tsx     # Sticky navbar with active section
│   │   ├── Footer.tsx     # Footer
│   │   └── ThemeProvider.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── SectionWrapper.tsx
│       ├── LoadingScreen.tsx
│       ├── CustomCursor.tsx
│       └── ScrollProgressBar.tsx
├── hooks/
│   └── useScrollProgress.ts
├── lib/
│   └── utils.ts           # GitHub API, helpers
└── types/
    └── index.ts           # TypeScript types
```

## 🔧 Customization

1. **Personal info** — Edit `src/lib/utils.ts` (`getFallbackProjects`) and section components
2. **GitHub username** — Change `LeQuangLong2410` in `ProjectsSection.tsx` and `utils.ts`
3. **Colors** — Edit CSS variables in `globals.css`
4. **Skills** — Edit arrays in `SkillsSection.tsx`
5. **Timeline** — Edit `TIMELINE` in `ExperienceSection.tsx`

## 🌐 Deployment
🚀 Deploy with Vercel

The easiest and most optimized way to deploy this project built with Next.js.

Steps:
1. Push your code to GitHub
2. Go to https://vercel.com
3. Sign in with your GitHub account
4. Import this repository
5. Click Deploy
✅ Your site will be live in seconds with automatic CI/CD.

🌍 Live Demo

My Portfolio: https://lequanglong-portfolio.vercel.app/ 
