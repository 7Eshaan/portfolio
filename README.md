# Portfolio — Eshaan Dogra

Personal developer portfolio for **Eshaan Dogra**, built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## Highlights

- **Monochrome Editorial Layout** — Centered `765px` column typography pairing `Inter`, `IBM Plex Mono`, and `Allura`.
- **Radial Dark / Light Theme Toggle** — Defaults cleanly to dark mode with a pre-paint `<script>` in `layout.tsx` to avoid theme flashes, paired with a View Transitions radial mask reveal (`ThemeToggle`) that expands directly from the toggle button (and falls back cleanly under `prefers-reduced-motion`).
- **Hero Sidebar Widgets** — Compact **Listening To** marquee card and **Software I use** continuous icon conveyor (`Helium`, `Brave`, `Obsidian`, `Ghostty`, `Vorssaint`, `LadyBird`, `T3 Code`, `DeepSeek Harness`).
- **Live GitHub Integrations (`src/lib/github.ts`)** — Server-rendered with hourly ISR (`revalidate = 3600`) and unauthenticated fallbacks:
  - **Projects** — Pulls pinned repositories (`7Eshaan`), displaying descriptions, tech icons, and hover previews (`Plewtus`, `Denco`, `Tabnaut`, `Job Tracker`).
  - **Contributions** — Interactive 53-week GitHub contribution heatmap with hover/focus day tooltips.
  - **Open Source** — Merged upstream PR feed (`version-fox/vfox`, `go-gitea/gitea`) with organization avatars, diffstat blocks (`+additions -deletions`), and expandable list controls.
- **Contact & Footer** — One-click clipboard copy for `eshaandogra7@gmail.com`, social links, and smooth back-to-top navigation.

## Stack

- **Framework**: Next.js `16.5.0` (App Router + Turbopack)
- **UI**: React `19.3.1`, TypeScript
- **Styling**: Tailwind CSS `4.3.5` (`@tailwindcss/turbopack`) + CSS custom properties in `src/app/globals.css`
- **Lint & Format**: Biome `2.6.10`

## Project Structure

```text
├── public/
│   ├── apps/           # Software conveyor icons
│   ├── music/          # Listening widget cover art
│   ├── projects/       # Project card preview screenshots
│   └── pfp.jpg         # Hero portrait
└── src/
    ├── app/
    │   ├── globals.css # Design tokens, theme sweep, and responsive layout
    │   ├── layout.tsx  # Fonts, metadata, and pre-paint theme script
    │   └── page.tsx    # Section composition & ISR config
    ├── components/     # Hero, Navbar, ThemeToggle, Projects, Contributions, OpenSource, Contact
    └── lib/
        ├── github.ts   # GitHub GraphQL/REST & fallback data fetchers
        └── portfolio.ts# Copy, links, apps, and project media metadata
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Optional GitHub token**

   Live GitHub data works out of the box using unauthenticated fallbacks, or you can set `GITHUB_TOKEN` in `.env.local` for higher API rate limits:

   ```bash
   GITHUB_TOKEN=your_github_token
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command             | Description                                         |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Start the Next.js development server                |
| `npm run build`     | Create an optimized production build                |
| `npm run start`     | Serve the production build                          |
| `npm run lint`      | Run Biome checks (`biome check`)                    |
| `npm run format`    | Format codebase with Biome (`biome format --write`) |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`)       |
