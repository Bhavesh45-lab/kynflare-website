# Kynflare website

The official Kynflare homepage: blenders, mixer grinders and kitchen appliances.

This `GitHub-Live-Website` folder holds only what goes online. Everything in it is uploaded to GitHub; nothing else is. Design files, logo sources, original videos and recordings live in the `Others` folder next to it.

It is plain HTML, CSS and JavaScript with no build step.

## Preview on your computer

Double-click `index.html`. Some browsers block videos from a local file. If anything looks wrong, run a small local server from this folder instead:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Folder structure

```
GitHub-Live-Website/
├── index.html              Homepage
├── products.html           All products, by category (Launching soon)
├── support.html            Registration, warranty claims, service booking, manuals, FAQs
├── contact.html            Contact details and contact form
├── careers.html            Careers
├── press.html              Press kit: logos, colours, press contact
├── privacy.html            Privacy Policy (with cookies section)
├── terms.html              Terms of Use
├── 404.html                "Page not found" page
├── robots.txt              Tells search engines they may index the site
├── .gitignore              Files Git should ignore
├── README.md               This guide
├── css/
│   └── styles.css          All styles: colours, fonts, layout, mobile rules
├── js/
│   └── main.js             Menu, dropdowns, video controls, scroll effects, newsletter form
└── assets/
    ├── fonts/              Sora and Inter font files (self-hosted) and their licences
    ├── icons/              favicon.svg, favicon-32.png, apple-touch-icon.png, icon-512.png
    ├── video/              Brand film: 1080p (desktop), 720p (phones), poster frame
    └── images/
        ├── brand/          Logo with dark text (header) and white text (footer)
        ├── hero/           Top banner, 3840 px and 1920 px
        ├── products/       Category cards: blenders, mixer grinders, kitchen appliances
        ├── innovation/     Mixer exploded view, 3840 px and 1920 px
        ├── steps/          "How it works" photos
        ├── lifestyle/      "Taste" and "Our Story" photos
        └── social/         og-image.jpg, the preview shown when the link is shared
```

## Page sections

1. Header and menu
2. Hero: "Powerful by design. Effortless by nature."
3. Product categories
4. Brand film: "In your kitchen"
5. Innovation: mixer exploded view
6. How it works: "Effortless. Power in every step."
7. "Taste the ultimate perfection."
8. Our Story
9. Support
10. Footer: newsletter, links, contact

## Brand

| Use | Value |
| --- | --- |
| Accent orange (buttons, lines) | `#F26B1D` |
| Logo triangle (saffron) | `#F47C20` |
| Text | `#1B1B1B` |
| Page background | `#F6F1EC` |
| Header background | `#F4F0EB` |
| Cards | `#F2E9E3` |
| Footer | `#171310` |
| Headings font | Sora (self-hosted in assets/fonts) |
| Body font | Inter (self-hosted in assets/fonts) |

All colours are CSS variables at the top of `css/styles.css`.

## Put it on GitHub

1. Create a new repository on github.com, for example `kynflare-website`. Leave "Add a README" unticked.
2. In a terminal, from inside this `GitHub-Live-Website` folder:

```
git init
git add .
git commit -m "Kynflare website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/kynflare-website.git
git push -u origin main
```

## Make it live

Any static host works. Two simple options:

- **GitHub Pages (free):** in the repository, open Settings → Pages, set Source to "Deploy from a branch", choose `main` and `/ (root)`, then Save.
- **Netlify or Vercel (free tier):** import the GitHub repository. No build command is needed; the publish folder is the root.

## Connect your domain

1. Buy the domain from any registrar (GoDaddy, Namecheap, Hostinger, Google Domains partners, etc.).
2. On your host, add the custom domain:
   - **GitHub Pages:** Settings → Pages → Custom domain, enter `www.yourdomain.com`, then tick "Enforce HTTPS" once it's available.
   - **Netlify or Vercel:** Domains → Add domain.
3. At your registrar, add the DNS records the host shows you. For GitHub Pages these are a `CNAME` record for `www` pointing to `YOUR-USERNAME.github.io`, and four `A` records for the bare domain: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
4. DNS changes can take from a few minutes to 24 hours.

## Before going live

- [ ] Replace the placeholder emails (`care@kynflare.com`, `careers@kynflare.com`, `press@kynflare.com`) and phone number (`1800 000 000`). They appear in every page, so use Find and Replace across the folder.
- [ ] Forms (registration, warranty, service, contact, newsletter) open the visitor's email app with the details filled in, so they work without a server. Later you can connect a form service (for example Formspree or Netlify Forms) to receive them directly.
- [ ] Have the Privacy Policy and Terms of Use reviewed by a lawyer before launch.
- [ ] Add social media links to the footer once the accounts exist.
- [ ] After the domain works, change `og:image` in `index.html` to the full address, and add a `Sitemap:` line to `robots.txt` if you create a sitemap.
- [ ] The hero, product and exploded-view images were AI-upscaled from mockups. Swap in original high-resolution renders, keeping the same file names, when you have them.
