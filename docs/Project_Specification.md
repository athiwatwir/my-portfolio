# Project Specification: Professional Developer Portfolio

## 1. Project Overview

Build a professional personal portfolio website for a Full-stack Developer.

The website serves two main purposes:

1. Professional portfolio for applying to Full-stack Developer positions.
2. Business portfolio for attracting freelance clients and software development projects.

The website must support Thai and English.

Design direction:
Modern Professional, Clean Tech, Minimal, Corporate and Trustworthy.

The result must look like a real professional developer portfolio, not a generic resume template.

## 2. Technology Stack

Use:

- Astro (latest stable version)
- TypeScript
- Tailwind CSS v4
- Lucide Astro
- Astro Content Collections
- Native CSS animations
- Static Site Generation (SSG)

Keep the project lightweight.

Avoid unnecessary dependencies.

Do not use React, Vue or other frontend frameworks unless absolutely necessary.

No backend, database, authentication or admin dashboard.

## 3. Design System

Design style:
- Professional
- Clean
- Modern
- Minimal
- Corporate
- Trustworthy

Light theme color palette:
- Background: #FFFFFF
- Surface: #F3F5F8
- Primary: #172B4D
- Accent: #2563EB
- Success: #16A34A
- Text: #1E293B
- Muted: #64748B
- Border: #E2E8F0

Typography:
- Use a modern sans-serif font.
- Support Thai and English.
- Ensure Thai typography is readable.
- Use consistent font weights and line heights.

Layout:
- Maximum content width around 1200px.
- Consistent spacing system.
- Responsive grid.
- Clean cards.
- Subtle shadows and borders.
- Rounded corners.
- Clear visual hierarchy.

Optional: Add a Dark Mode toggle.

Do not overuse animations, gradients or decorative effects.

## 4. Homepage Sections

### Header

- Personal logo or initials.
- Navigation links.
- Language switcher.
- Optional theme toggle.
- Contact button.
- Responsive mobile menu.

### Hero Section

Display:
- Professional introduction.
- Full-stack Developer title.
- Short description.
- Primary CTA: View My Work.
- Secondary CTA: Download Resume.
- Freelance availability indicator.
- Optional profile photo.

Suggested headline:

"Building Web Applications & Business Solutions."

Suggested description:

"I develop scalable web applications, business systems and digital solutions from concept to production."

### Featured Projects

Display 4–6 projects.

Each card should include:
- Project thumbnail.
- Project name.
- Project category.
- Short description.
- Technology tags.
- View Details link.

### About Me

Explain:
- Professional background.
- Development experience.
- Technical capabilities.
- Understanding of business workflows.
- Problem-solving approach.

### Technical Skills

Organize into categories:

Backend:
- PHP
- Laravel

Frontend:
- JavaScript
- Vue.js
- Nuxt.js
- HTML
- CSS
- Tailwind CSS

Database:
- MySQL

CMS:
- WordPress

Infrastructure:
- Linux
- Cloudflare
- Server Management
- Deployment

Other:
- REST API
- API Integration
- Git
- ERP / Business Systems

Only display technologies supported by actual experience.

### Experience

Display:
- Company or project.
- Position.
- Duration.
- Responsibilities.
- Technologies used.

Use a clean timeline or structured list.

### Services

Display services for potential clients:

- Website Development
- Web Application Development
- Backend & API Development
- Business Management Systems
- Database Design
- Server Management & Deployment
- WordPress Development

### Contact

Display:
- Email
- GitHub
- LinkedIn
- Facebook
- LINE
- Contact CTA

Include a downloadable English and Thai Resume.

## 5. Project Detail Pages

Create a reusable project detail template.

Each project page should include:

- Project title.
- Project category.
- Overview.
- Business problem.
- Solution.
- Main features.
- Development responsibilities.
- Technologies used.
- Project screenshots.
- Live website link.
- Related projects.

Do not invent project information.

Use placeholders where details are missing.

## 6. Internationalization

Support:
- English: /en/
- Thai: /th/

Requirements:
- English as default language.
- Root URL redirects to /en/.
- Language switcher.
- Preserve current page when switching languages.
- Translate all navigation and UI labels.
- Localize project descriptions.
- Localized page titles and meta descriptions.
- Set correct HTML lang attribute.

Keep translations separate from UI components.

Use shared components for both languages.

## 7. Content Architecture

Use Astro Content Collections for projects.

Create a typed project schema.

Project data should support:
- slug
- title
- category
- thumbnail
- gallery
- technologies
- featured
- liveUrl
- githubUrl
- descriptionEn
- descriptionTh

Each project must have localized content.

Adding a new project should not require changing the homepage component.

Keep personal profile, skills and experience in separate data files.

## 8. Animation & Interaction

Use lightweight CSS animations.

Implement:
- Smooth scrolling.
- Subtle hover effects.
- Project card transitions.
- Navigation interactions.
- Mobile menu.
- Optional section reveal animations.

Respect prefers-reduced-motion.

Avoid heavy JavaScript animation libraries.

## 9. SEO

Implement:
- Dynamic title.
- Meta description.
- Canonical URL.
- Open Graph metadata.
- Sitemap.
- robots.txt.
- Favicon.
- Semantic HTML.
- Correct heading hierarchy.
- Localized metadata.
- hreflang links for Thai and English pages.

## 10. Performance

Requirements:
- Static Site Generation.
- Optimize images using WebP or AVIF.
- Lazy-load below-the-fold images.
- Avoid unnecessary client-side JavaScript.
- Minimize dependencies.
- Avoid layout shifts.
- Responsive image dimensions.

Target excellent Lighthouse scores for Performance, Accessibility, Best Practices and SEO.

## 11. Responsive Design

Support:
- Mobile: 360px+
- Tablet: 768px+
- Desktop: 1024px+
- Large Desktop: 1440px+

Mobile must be fully functional.

Check navigation, typography, spacing and project cards on all screen sizes.

## 12. Code Quality

- Use reusable components.
- Use TypeScript types.
- Keep components small.
- Avoid duplicated code.
- Separate data from UI.
- Follow consistent naming conventions.
- Use semantic HTML.
- Avoid unnecessary JavaScript.
- Do not hardcode content inside reusable components.

## 13. Content Guidelines

The portfolio owner has experience in:

- Full-stack Web Development.
- Laravel and PHP.
- Nuxt.js and Vue.js.
- WordPress.
- MySQL.
- REST API Integration.
- Linux Server Management.
- Cloudflare.
- Deployment and Infrastructure.
- Business Management Systems.
- ERP workflows.

Highlight the ability to understand business requirements and develop complete applications from frontend to backend and production deployment.

Do not invent:
- Years of experience.
- Employment history.
- Client names.
- Project statistics.
- Achievements.
- Certifications.
- Performance metrics.

Use clearly marked placeholders for missing information.

## 14. Development Workflow

Before coding:

1. Inspect the existing project.
2. Check installed dependencies and versions.
3. Review Astro configuration.
4. Propose the implementation architecture.
5. Establish the design system.
6. Build shared components.
7. Implement homepage sections.
8. Implement Thai and English routing.
9. Implement project detail pages.
10. Add SEO and sitemap.
11. Optimize images and performance.
12. Run production build.
13. Fix all errors and warnings.

Do not overwrite existing configuration unnecessarily.

Work in logical stages.

After each stage, verify that the application builds successfully.

## 15. Final Deliverables

Deliver a complete production-ready portfolio website.

The final result must:
- Have a professional appearance.
- Support Thai and English.
- Work on mobile, tablet and desktop.
- Display projects attractively.
- Include downloadable resumes.
- Be SEO-friendly.
- Load quickly.
- Be easy to maintain.
- Deploy as a static website.

Prioritize design quality, usability, accessibility and maintainability.