# Ethics Metal Forming Machineries India — Homepage

A modern, premium, conversion-focused homepage for **Ethics Metal Forming Machineries India**, built as part of a React/Next.js frontend screening assignment using AI-assisted development workflow.

---

## 🚀 Live Preview

> Run locally with `npm run dev` and open [http://localhost:5173](http://localhost:5173)

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19 | Core UI library |
| **TypeScript** | 5.x | Type safety & clean code |
| **Vite** | 8.x | Build tool & dev server |
| **Tailwind CSS** | 3.4 | Utility-first styling |
| **Lucide React** | Latest | Icon library |

---

## 📋 Sections Built

| Section | Description |
|---|---|
| **Navbar** | Sticky glassmorphism nav with scrollspy active-link detection & responsive mobile drawer |
| **Hero** | Full-screen hero with animated gradient heading, radial glow effects, machine image, and dual CTA buttons |
| **About** | Company story, mission values, and key metrics (years, clients, models, support) |
| **Products** | 6-product grid with real images, specifications, and model numbers from the brochure |
| **Features / Why Us** | Animated feature cards highlighting quality, support, customization, and reliability |
| **Contact** | Contact form + real address, phone, email, and website from company brochure |
| **Footer** | Multi-column footer with navigation links, product listing, contact details, and legal bar |

---

## ✨ Key Features

- **Glassmorphism Design** — frosted-glass navbar and card components
- **Scroll Reveal Animations** — elements fade in as you scroll using `IntersectionObserver`
- **Scrollspy Navigation** — active nav link updates dynamically as sections enter the viewport
- **Smooth Scrolling** — all in-page navigation uses offset-corrected smooth scroll
- **Fully Responsive** — mobile-first layout, hamburger drawer on small screens, fluid grids
- **Real Company Data** — all content extracted from the official Ethics Metal Forming brochure (no placeholder text)
- **TypeScript Throughout** — typed props, event handlers, and data models
- **Production-Ready Build** — zero TypeScript errors, optimized Vite production bundle

---

## 📁 Project Structure

```
instabiz/
├── public/
│   ├── logo.png                  # Company logo
│   └── images/
│       ├── hero_machine.png
│       ├── product_busbar.jpg
│       ├── product_clinching.jpg
│       ├── product_bending.jpg
│       ├── product_rolling.jpg
│       ├── product_presses.jpg
│       └── product_tooling.jpg
├── src/
│   ├── data/
│   │   └── products.ts           # All product data (model, specs, images)
│   ├── sections/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Products.tsx
│   │   ├── Features.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx                   # Root component + scroll-reveal observer
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles + Tailwind + reveal animations
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## 🤖 AI Tools Used

- **Antigravity IDE (Google DeepMind)** — Primary AI coding assistant used to:
  - Extract company information from the PDF brochure
  - Scaffold the full React + TypeScript + Tailwind project
  - Design and implement all sections with production-quality code
  - Generate product images and visual assets
  - Debug TypeScript errors and ensure a clean build

---

## ⚙️ Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Jeet267/Instabiz.git
cd Instabiz

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output is placed in the `dist/` folder.

---

## 📐 Design Decisions

1. **Dark theme (Slate 950)** — matches the industrial/engineering nature of the company
2. **Blue accent (#3B82F6)** — professional, trustworthy, and modern
3. **Outfit + Inter fonts** — clean, geometric typefaces for a premium feel
4. **Grid-based layout** — structured information hierarchy matching brochure content
5. **Card-based product section** — allows scannable, comparison-friendly product browsing

---

## 📬 Company Contact (from Brochure)

- 📍 Doddanekundi Industrial Area, Opp to NGEF Ancillary, Mahadevapura Post, Bangalore – 560 048
- 📞 +91 9898124987
- 📧 info@instabizweb.com
- 🌐 www.instabizweb.com

---

## 📄 License

This project was created as a frontend screening assignment submission. All company information, logo, and branding belong to **Ethics Metal Forming Machineries India**.
