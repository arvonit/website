# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint

## Architecture

This is a personal website built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4.

### Key Structure

- `src/app/` - Next.js App Router pages
  - `page.tsx` - Homepage (welcome, latest experience, featured projects, and Let's connect)
  - `work/page.tsx` - All work experience
  - `projects/page.tsx` - All projects
  - `blog/page.tsx` - Blog listing page
  - `blog/[slug]/page.tsx` - Individual blog post page (uses MDX)
- `src/components/` - React components (about, header, layout, section, experience-card,
  project-card, connect, blog-post-card, theme-toggle)
- `src/lib/` - Utilities
  - `data.tsx` - Work experience and project content (set `featured` to show a project on the
    homepage)
  - `utils.ts` - Blog post loading (reads markdown from `posts/` directory)
  - `rehype-image-size.js` - Custom rehype plugin for image dimensions
- `posts/` - Markdown blog posts with frontmatter (title, date)

### Blog System

Blog posts are markdown files in `posts/` with YAML frontmatter. They are rendered using `next-mdx-remote` with remark-gfm (GitHub Flavored Markdown) and rehype plugins for slugs and image sizing. The `Post` type is defined in `src/lib/types.ts`.

### Styling

Uses Tailwind CSS 4, configured in `src/styles/globals.css` (no `tailwind.config.js`). Colors are
theme variables (`paper`, `ink`, `muted`, `subtle`, `panel`, `rule`, `accent`, `accent-soft`,
`accent-ink`) that switch values under `prefers-color-scheme: dark`, so components don't need
`dark:` variants. Blog posts use `@tailwindcss/typography` with the custom `prose-site` utility.
Inter is loaded via `next/font/google`.
