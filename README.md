# Rank Up Intensive – Landing Page

A high-converting, esports-themed landing page built with Next.js and Tailwind CSS.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

- `app/page.tsx` - Main landing page with all sections
- `app/layout.tsx` - Root layout and metadata
- `app/globals.css` - Global styles and Tailwind imports
- `tailwind.config.js` - Tailwind configuration with esports theme colors

## Sections Overview

The landing page is organized into the following sections (in order):

1. **Hero** (`#hero`) - Main headline, CTA buttons, animated background
2. **Why You're Stuck** (`#why-stuck`) - Problem identification cards
3. **Who's Coaching You** (`#coach`) - Coach bio and credentials
4. **How Coaching Works** (`#how-it-works`) - 4-step process breakdown
5. **Offer & Pricing** (`#pricing`) - Pricing packages and CTAs
6. **FAQ** (`#faq`) - Expandable FAQ accordion
7. **Footer** - Links, contact info, copyright

## Customization

All placeholder copy is clearly marked with comments. Simply search for "Placeholder" or "replace with" to find sections that need your actual content.

### Key Areas to Update:

- Hero section: Headline, subheadline, and CTA button text
- Why You're Stuck: The three problem cards
- Coach section: Coach name, bio, credentials, and badges
- How It Works: The four-step process descriptions
- Pricing: Package names, prices, features, and CTAs
- FAQ: Questions and answers
- Footer: Contact information and social links

## Design Features

- Dark esports theme with purple/cyan/pink gradient accents
- Fully responsive (mobile, tablet, desktop)
- Smooth animations and hover effects
- Interactive FAQ accordion
- Gradient text effects
- Glow effects on key elements
- Custom scrollbar styling

## Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS 3
- Custom esports-themed design system
