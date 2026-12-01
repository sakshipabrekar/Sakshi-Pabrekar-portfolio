<div align="center">

# Sakshi Pabrekar | Portfolio

A responsive personal portfolio for a **Full Stack .NET Developer**, built with Next.js, Tailwind CSS and shadcn/ui.

[![Live Site](https://img.shields.io/badge/Live-sakshi--portfolio-4f46e5?style=for-the-badge&logo=vercel&logoColor=white)](https://sakshi-portfolio-3urj.vercel.app/)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

---

## ✨ Features

- **Single-page layout** with Home, About, Skills, Projects, Experience and Contact sections
- **Sticky navigation** that highlights the current section as you scroll, with a mobile menu
- **Data-driven content**: projects, skills, experience and achievements live in arrays at the top of `app/page.tsx`
- **Resume download** button
- **SEO ready**: page title, description, keywords, Open Graph and Twitter metadata
- **Responsive and accessible**: mobile-first layout, semantic HTML, reduced-motion support
- **Consistent theme** through shadcn/ui design tokens in `globals.css`

## 🧰 Tech Stack

| Area | Tools |
|:--|:--|
| Framework | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS v4, `tw-animate-css` |
| UI | shadcn/ui (`Button`, `Badge`), lucide-react icons |
| Fonts | Geist Sans and Geist Mono via `next/font` |
| Hosting | Vercel |

## 📁 Project Structure

```text
├── app/
│   ├── layout.tsx        # Root layout, fonts and SEO metadata
│   ├── page.tsx          # Portfolio page (all sections and content data)
│   └── globals.css       # Tailwind import and theme tokens
├── components/ui/        # shadcn/ui components
├── public/
│   └── sakshi_pabrekar_software_developer.pdf   # Resume
└── README.md
```

## 🚀 Getting Started

**Prerequisites:** Node.js 18.18 or later (use a current LTS release).

```bash
# 1. Clone the repository
git clone https://github.com/sakshipabrekar/<your-portfolio-repo>.git
cd <your-portfolio-repo>

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. Changes to `app/page.tsx` update automatically.

### Other scripts

```bash
npm run build   # Create a production build
npm run start   # Run the production build locally
npm run lint    # Lint the code
```

## 🛠️ Customizing

1. **Personal details**: edit the constants at the top of `app/page.tsx` (`GITHUB`, `LINKEDIN`, `EMAIL`, `RESUME`).
2. **Content**: update the `skills`, `projects`, `experience` and `achievements` arrays in the same file.
3. **Resume**: put your PDF in `public/` and make sure the `RESUME` constant matches its file name.
4. **Colors**: change the `--primary`, `--accent` and `--ring` tokens in `app/globals.css`.
5. **SEO**: update `SITE_URL`, title and description in `app/layout.tsx`. Add an `opengraph-image.png` (1200×630) to `app/` for link previews.

## ☁️ Deployment

The site is deployed on [Vercel](https://vercel.com). To deploy your own copy:

1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Keep the default Next.js settings and click **Deploy**. Every push to `main` redeploys automatically.

## 📬 Contact

- 📧 [pabrekarsakshi08@gmail.com](mailto:pabrekarsakshi08@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/sakshi-pabrekar-b53b1422b)
- 🐙 [GitHub](https://github.com/sakshipabrekar)

---

<div align="center">

© 2026 Sakshi Pabrekar. All rights reserved.

</div>