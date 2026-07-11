# Arega Mulu's Project

![App Preview](https://imgix.cosmicjs.com/7ff150a0-7d46-11f1-94ad-a52b70e9a615-autopilot-photo-1461749280684-dccba630e2f6-1783787717282.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive blog platform built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). It showcases posts, authors, and categories managed entirely through your Cosmic bucket.

## Features

- 📝 **Blog Posts** – Full post listings with featured images, excerpts, and rich content
- 👤 **Author Profiles** – Dedicated author pages with bio, photo, and their published posts
- 🏷️ **Category Pages** – Browse posts grouped by category
- 🖼️ **Optimized Images** – Fast-loading imgix-powered images
- 📱 **Responsive Design** – Looks great on mobile, tablet, and desktop
- ⚡ **Server Components** – Fast, secure data fetching with Next.js App Router
- 🎨 **Modern UI** – Clean design with Tailwind CSS and Inter font

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a52709167f2f6a3f805a180&clone_repository=6a52716467f2f6a3f805a1a9)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Arega Mulu's Project"

### Code Generation Prompt

> Build a Next.js application for a website called "Arega Mulu's Project". The content is managed in Cosmic CMS with the following object types: author, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) – React framework with App Router
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) – Headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account and bucket

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all posts with connected authors and categories
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const posts = response.objects

// Fetch a single post by slug
const { object } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post' })
  .depth(1)
```

## Cosmic CMS Integration

This app connects to three Cosmic object types:

- **author** – full_name, job_title, bio, profile_photo, email
- **categories** – name, description
- **posts** – title, excerpt, content, featured_image, published_date, category

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) for optimal security and performance.

## Deployment Options

### Vercel

1. Push your code to a Git repository
2. Import the project into [Vercel](https://vercel.com)
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy!

### Netlify

1. Push your code to a Git repository
2. Import the project into [Netlify](https://netlify.com)
3. Add your environment variables
4. Deploy!

<!-- README_END -->