# Project: Creative Developer Portfolio

## 1. Project Overview

Build a modern, creative, premium-quality personal portfolio website for a Full-stack Developer.

The website will serve two purposes:
- Professional portfolio for applying to Full-stack Developer positions.
- Personal portfolio for attracting freelance clients and business opportunities.

The website must support Thai and English languages.

Design direction: Creative Developer / Digital Studio / Modern Editorial.

The website should look like a professional developer portfolio, not a generic resume template.

## 2. Technology Stack

- Astro (latest stable version)
- TypeScript
- Tailwind CSS v4
- Lucide Icons
- Astro Content Collections
- CSS animations
- Static Site Generation (SSG)

Keep dependencies minimal.

Do not use React, Vue or other frontend frameworks unless absolutely necessary.

No backend, database, authentication or admin dashboard.

## 3. Design System

Visual direction:
- Creative
- Modern
- Minimal
- Premium
- Editorial typography
- Strong visual hierarchy

Color palette:
- Background: #101010
- Surface: #1A1A1A
- Primary: #C6FF4D
- Text: #F5F5F5
- Muted: #999999

Design requirements:
- Large and expressive typography.
- Clean layouts with generous whitespace.
- Modern grid-based project cards.
- Rounded corners used selectively.
- Subtle borders and hover effects.
- Alternating dark and light sections where appropriate.
- Smooth transitions.
- Fully responsive layouts.

Avoid excessive gradients, excessive glassmorphism and unnecessary decorative effects.

## 4. Website Structure

### Home Page

Create the following sections:

1. Hero
   - Developer name
   - Full-stack Developer title
   - Short professional introduction
   - Primary CTA: View Projects
   - Secondary CTA: Contact Me
   - Availability status for freelance opportunities

2. Selected Projects
   - Display 4–6 featured projects.
   - Use visually attractive project cards.
   - Show project image, title, category and technologies.
   - Include links to project details and live websites when available.

3. About Me
   - Professional background.
   - Development experience.
   - Problem-solving approach.
   - Experience developing real-world business applications.

4. Technical Expertise
   - Backend Development
   - Frontend Development
   - Database
   - API Integration
   - Server & Infrastructure
   - DevOps & Deployment

5. Work Experience
   - Company or project
   - Position
   - Responsibilities
   - Technologies

6. Services
   - Website Development
   - Web Application Development
   - Backend & API Development
   - Business Management Systems
   - Server Management & Deployment

7. Contact
   - Email
   - GitHub
   - LinkedIn
   - Facebook
   - LINE
   - Download Resume

### Project Detail Page

Each project should have:
- Project title
- Overview
- Problem and solution
- Main features
- Technologies used
- Screenshots
- Development responsibilities
- Live website link (optional)
- Related projects

## 5. Internationalization (i18n)

Support two languages:
- English: /en/
- Thai: /th/

Requirements:
- Language switcher in the navigation.
- Preserve the current page when switching languages.
- All UI text must support both languages.
- Project descriptions must have Thai and English content.
- Localized metadata and SEO.
- Use shared components and data structures.

Default language: English.

Root URL / should redirect to /en/.

## 6. Project Data Management

Use Astro Content Collections for project information.

Each project should have:
- slug
- title
- category
- description
- thumbnail
- gallery
- technologies
- featured
- liveUrl (optional)
- githubUrl (optional)
- content in Thai and English

Keep project content separate from UI components.

Adding a new project should not require editing the main page layout.

## 7. Animation & Interaction

Implement subtle and professional animations:
- Hero entrance animation.
- Scroll reveal for sections.
- Project card hover interactions.
- Smooth scrolling.
- Navigation transition.
- Button hover effects.
- Mobile navigation menu.

Requirements:
- Prefer CSS animations.
- Avoid heavy animation libraries.
- Respect prefers-reduced-motion.
- Maintain good performance on mobile devices.

## 8. SEO & Performance

Implement:
- Dynamic page titles.
- Meta descriptions.
- Open Graph metadata.
- Canonical URLs.
- Sitemap.
- robots.txt.
- Favicon.
- Semantic HTML.
- Optimized images using WebP or AVIF.
- Lazy loading for non-critical images.
- Responsive image dimensions.
- Proper heading hierarchy.

Target:
- Excellent Lighthouse Performance.
- Good SEO.
- Good Accessibility.
- Fast initial page load.

## 9. Code Architecture

Follow these rules:
- Reusable components.
- Keep components small and maintainable.
- Separate content, configuration and UI.
- Use TypeScript types.
- Avoid duplicated code.
- Avoid unnecessary JavaScript.
- Use semantic HTML.
- Use consistent naming conventions.
- Keep global styles organized.
- Do not hardcode project content inside components.

## 10. Responsive Design

Support:
- Mobile: 360px and above.
- Tablet: 768px and above.
- Desktop: 1024px and above.
- Large screens: 1440px and above.

Mobile experience is important.

Ensure navigation, project cards, typography and spacing work properly on all screen sizes.

## 11. Development Workflow

Before implementing:
1. Inspect the existing project.
2. Check installed Astro and Tailwind versions.
3. Review the existing configuration.
4. Create a clean project architecture.
5. Establish design tokens and typography.
6. Implement shared components.
7. Build the homepage.
8. Implement bilingual routing.
9. Implement project detail pages.
10. Add SEO and performance optimization.
11. Run production build and fix all errors.

Do not overwrite existing configuration unnecessarily.

## 12. Content Guidelines

Use professional but natural language.

The portfolio owner has experience with:
- Laravel and PHP
- Nuxt.js and Vue.js
- WordPress
- MySQL
- REST API Integration
- Linux Server Management
- Cloudflare
- Website Deployment
- Business Management Systems
- ERP and business workflows

Highlight the ability to develop complete business applications, understand business requirements, and manage systems from development to production.

Do not invent employment history, client names, project statistics, achievements or technical capabilities.

Use clearly marked placeholders where actual information is missing.

## 13. Final Deliverables

The finished website should:
- Look like a premium creative developer portfolio.
- Have complete Thai and English versions.
- Display projects attractively.
- Work on mobile and desktop.
- Be easy to maintain and extend.
- Be deployable as a static website.
- Have no unnecessary backend dependencies.

Start by presenting the proposed architecture and implementation plan, then proceed with development in logical stages.

Prioritize design quality, usability, maintainability and performance.