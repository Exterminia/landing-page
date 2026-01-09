# Assets Folder

This folder contains all static assets for the landing page.

## Folder Structure

- **`images/`** - General images (logos, photos, illustrations, etc.)
- **`backgrounds/`** - Background images and patterns
- **`icons/`** - Icon files (SVG, PNG icons)

## How to Use in Next.js

In Next.js, files in the `public` folder are served from the root URL. 

### Example Usage:

```jsx
// In your React components:
<img src="/assets/images/logo.png" alt="Logo" />
<img src="/assets/backgrounds/hero-bg.jpg" alt="Background" />
<img src="/assets/icons/trophy.svg" alt="Trophy icon" />

// Or using Next.js Image component:
import Image from 'next/image'

<Image 
  src="/assets/images/coach-photo.jpg" 
  alt="Coach" 
  width={500} 
  height={500}
/>
```

### Background Images in CSS:

```css
.hero-section {
  background-image: url('/assets/backgrounds/hero-bg.jpg');
}
```

## File Naming Conventions

- Use lowercase with hyphens: `hero-background.jpg`
- Be descriptive: `coach-profile-photo.jpg` not `img1.jpg`
- Keep file sizes optimized for web
