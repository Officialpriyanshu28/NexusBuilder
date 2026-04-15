export const blueprintSections = [
  {
    id: 'summary',
    title: 'Executive Summary',
    content: `
### Product Summary
A modern, AI-powered, no-code website builder SaaS designed to replace the clunky experience of WordPress with the simplicity of Canva and the power of Webflow. It allows users to generate, design, and publish lightning-fast websites visually.

### Recommended MVP Scope
- Drag-and-drop visual editor (sections, text, images, buttons).
- 10 premium responsive templates.
- AI Assistant for copy generation and section building.
- Basic SEO settings (meta tags, slugs).
- One-click publishing to a subdomain.
- Firebase integration for user data.

### Feature Priority List
1. **P0 (Critical):** Canvas editor, basic elements, saving/publishing, user auth.
2. **P1 (High):** AI text/layout generation, responsive toggles, templates.
3. **P2 (Medium):** Custom domains, blog CMS, form builder, Firebase/GitHub integrations.
4. **P3 (Low):** Plugin marketplace, advanced animations, team collaboration.

### Launch Strategy
- **Pre-launch:** Build a waitlist using a landing page built on the platform itself.
- **Beta:** Invite 500 waitlist users for free in exchange for feedback and testimonials.
- **Product Hunt Launch:** Showcase the "AI to Website in 60 seconds" feature.
- **Growth:** Partner with freelance designers and agencies to use the tool for their clients.

### Future Upgrade Roadmap
- **Year 1:** E-commerce capabilities, membership sites, advanced CMS.
- **Year 2:** Native mobile app builder, enterprise SSO, white-label agency plans.
    `
  },
  {
    id: '1-vision',
    title: '1. Product Vision',
    content: `
To democratize web creation by providing a platform where anyone—regardless of technical skill—can build, manage, and scale a professional, high-performance website using intuitive visual tools and AI assistance.
    `
  },
  {
    id: '2-target-users',
    title: '2. Target Users',
    content: `
- **Small Business Owners:** Need a professional site quickly without hiring an agency.
- **Freelance Designers:** Want to build client sites faster without coding.
- **Creators & Bloggers:** Need a beautiful, easy-to-manage platform for content.
- **Startups:** Need landing pages to test ideas and capture leads rapidly.
    `
  },
  {
    id: '3-core-features',
    title: '3. Core Features',
    content: `
- **Visual Drag-and-Drop Editor:** WYSIWYG canvas with real-time preview.
- **Responsive Design:** Auto-scaling layouts for Desktop, Tablet, and Mobile.
- **Ready-Made Templates:** Professionally designed, niche-specific starting points.
- **Theme Customization:** Global colors, typography, and spacing controls.
- **Media Library:** Asset management with AI image generation.
- **Basic SEO Settings:** Page titles, descriptions, social share images.
- **Hosting & Deployment:** One-click publish to global CDN.
    `
  },
  {
    id: '4-advanced-features',
    title: '4. Advanced Features',
    content: `
- **Dynamic CMS:** Custom collections for blogs, portfolios, and directories.
- **Form Builder:** Drag-and-drop forms with webhook and email integrations.
- **Header/Footer Builder:** Global components that update across all pages.
- **User Roles & Permissions:** Admin, Editor, and Viewer access levels.
- **Analytics Dashboard:** Built-in traffic, bounce rate, and conversion tracking.
- **GitHub Code Export:** Export clean React/Tailwind code to a GitHub repository.
- **Firebase Connect:** Bring your own Firebase project for custom database/auth needs.
    `
  },
  {
    id: '5-vs-wordpress',
    title: '5. Unique Features vs WordPress',
    content: `
- **Zero Maintenance:** No manual plugin updates, PHP version checks, or database crashes.
- **True Visual Editing:** No abstract backends; you edit exactly what the user sees.
- **Built-in AI:** Native AI for writing copy, generating images, and building layouts, not bolted on via plugins.
- **Speed by Default:** Outputs static/edge-rendered React code, guaranteeing 90+ Core Web Vitals without caching plugins.
- **Clean Code Export:** Unlike WP's messy HTML output, users can export clean, developer-ready React/Tailwind code.
    `
  },
  {
    id: '6-user-flow',
    title: '6. User Flow (Signup to Publish)',
    content: `
1. **Onboarding:** User signs up via Google/Email.
2. **Creation Method:** Chooses "Start from Template", "Blank Canvas", or "Generate with AI".
3. **AI Generation (Optional):** User types "A dark-themed portfolio for a photographer". AI generates the site.
4. **Editing:** User enters the Builder. Drags elements, changes text, uploads images.
5. **Global Styling:** User tweaks the global theme (colors, fonts).
6. **Preview:** User checks Mobile and Tablet views.
7. **Publishing:** User clicks "Publish". Site goes live on user.nexusbuilder.com.
8. **Custom Domain:** User upgrades to Pro to connect www.theirsite.com.
    `
  },
  {
    id: '7-dashboard',
    title: '7. Dashboard Structure',
    content: `
- **My Sites:** Grid view of all projects with thumbnail previews.
- **Site Overview:** Traffic stats, form submissions, quick edit button.
- **Domains & Hosting:** SSL status, DNS records, bandwidth usage.
- **Team & Access:** Invite members, manage roles.
- **Settings:** Billing, API keys, integrations (Firebase, GitHub).
    `
  },
  {
    id: '8-page-builder',
    title: '8. Page Builder Structure',
    content: `
- **Top Bar:** Page selector, Viewport toggles (Desktop/Mobile), Undo/Redo, Preview, Publish, AI Assistant, GitHub Export.
- **Left Panel (Add):** Elements (Text, Image, Button, Form), Layouts (Sections, Grids), Pages, CMS Collections.
- **Center Canvas:** The interactive iframe/div where the site is rendered and manipulated.
- **Right Panel (Properties):** Context-aware settings for the selected element (Typography, Spacing, Colors, Actions).
    `
  },
  {
    id: '9-theme-system',
    title: '9. Theme System Design',
    content: `
- **Design Tokens:** Centralized variables for Primary Color, Secondary Color, Base Font, Heading Font, Border Radius.
- **CSS Variables:** Tokens are injected into the canvas as CSS variables (e.g., --color-primary).
- **Element Inheritance:** All builder elements reference these variables by default, allowing one-click global redesigns.
    `
  },
  {
    id: '10-plugin-architecture',
    title: '10. Plugin/Add-on Architecture',
    content: `
- **App Marketplace:** A curated store for integrations (Stripe, Mailchimp, Google Analytics).
- **Webhooks:** Event-driven architecture allowing external services to listen to form submissions or publishes.
- **Custom Code Injection:** Safe zones in the <head> and <body> for users to paste custom scripts (GTM, Facebook Pixel).
    `
  },
  {
    id: '11-database-schema',
    title: '11. Database Schema Overview',
    content: `
Using PostgreSQL (or Firebase Firestore):
- **Users:** id, email, role, stripe_customer_id
- **Projects:** id, user_id, name, subdomain, custom_domain, published_version
- **Pages:** id, project_id, slug, title, seo_metadata
- **Elements (JSONB):** id, page_id, tree_data (Stores the nested JSON structure of the page builder)
- **Assets:** id, project_id, url, type, size
    `
  },
  {
    id: '12-tech-stack',
    title: '12. Tech Stack',
    content: `
- **Frontend (Builder UI):** React 18, TypeScript, Tailwind CSS, Zustand (State Management), Framer Motion.
- **Canvas Engine:** Craft.js or custom recursive React renderer.
- **Backend/API:** Node.js (Express) or Next.js API Routes.
- **Database:** PostgreSQL (Supabase) or Firebase.
- **Hosting/Deployment:** Vercel or AWS S3 + CloudFront (for published user sites).
- **AI:** Google Gemini API (for text, code, and image generation).
    `
  },
  {
    id: '13-security-performance',
    title: '13. Security & Performance Plan',
    content: `
- **Security:** 
  - JWT-based authentication.
  - Strict sanitization of all user inputs to prevent XSS in the builder.
  - Role-Based Access Control (RBAC) at the API level.
- **Performance:**
  - Published sites are compiled to static HTML/CSS/JS (SSG) for instant loading.
  - Images are automatically compressed and served via CDN in WebP format.
  - Lazy loading for images and below-the-fold components.
    `
  },
  {
    id: '14-seo-mobile',
    title: '14. SEO & Mobile Responsiveness',
    content: `
- **SEO:** Auto-generated XML sitemaps, customizable robots.txt, canonical tags, and easy UI for meta titles/descriptions.
- **Mobile:** Mobile-first CSS generation. The builder allows users to override styles specifically for tablet and mobile breakpoints without affecting desktop.
    `
  },
  {
    id: '15-mvp',
    title: '15. MVP Features',
    content: `
- User Auth & Dashboard.
- Drag-and-drop canvas with 10 basic elements.
- Global color/font settings.
- AI Text Generation.
- Save and Publish to .nexusbuilder.com subdomain.
    `
  },
  {
    id: '16-phase-2',
    title: '16. Phase 2 Features',
    content: `
- Custom Domain mapping with auto-SSL.
- Blog/CMS collections.
- Form builder with email notifications.
- AI Image Generation (Media Library).
- GitHub Code Export.
    `
  },
  {
    id: '17-phase-3',
    title: '17. Phase 3 Features',
    content: `
- E-commerce (Stripe integration for digital/physical products).
- Membership areas and gated content.
- Advanced animations (scroll triggers, parallax).
- Real-time multiplayer collaboration (Figma-style).
    `
  },
  {
    id: '18-monetization',
    title: '18. Monetization Strategy',
    content: `
- **Free Tier:** Unlimited building, publish to subdomain, platform branding badge.
- **Pro ($15/mo):** Custom domain, remove branding, basic CMS, 10GB bandwidth.
- **Business ($39/mo):** Advanced CMS, team members, analytics, priority support.
- **Agency ($99/mo):** White-labeling, client billing, unlimited sites.
    `
  },
  {
    id: '19-admin-panel',
    title: '19. Admin Panel Features',
    content: `
- **User Management:** View, ban, or assist users.
- **Subscription Management:** Track MRR, handle refunds, monitor churn.
- **Template Manager:** Push new templates to the global library.
- **System Health:** Monitor API usage (especially Gemini AI costs) and server uptime.
    `
  },
  {
    id: '20-ai-features',
    title: '20. AI Features Inside the Builder',
    content: `
- **AI Site Generator:** "Describe your business" -> Outputs a full 3-page site layout.
- **AI Copywriter:** "Make this paragraph more professional" or "Generate 3 headlines for a bakery".
- **AI Image Studio:** Generate custom assets directly into the media library using Gemini Image models.
- **AI Section Builder:** "Add a pricing table with 3 tiers" -> Instantly drops a styled pricing component onto the canvas.
    `
  },
  {
    id: '21-deployment',
    title: '21. Deployment Plan',
    content: `
- **Builder App:** Deployed on Vercel or Google Cloud Run for high availability.
- **User Sites:** When a user clicks "Publish", the JSON tree is compiled into static HTML/CSS and pushed to an AWS S3 bucket fronted by CloudFront CDN for global edge delivery.
    `
  },
  {
    id: '22-team-roles',
    title: '22. Team Roles Needed',
    content: `
- **1x Product Architect / Lead Full-Stack (You):** System design, core canvas engine.
- **1x Frontend Engineer:** UI components, drag-and-drop interactions, Tailwind styling.
- **1x Backend/DevOps Engineer:** Publishing pipeline, database architecture, custom domains.
- **1x UI/UX Designer:** Template creation, builder interface design.
    `
  },
  {
    id: '23-roadmap',
    title: '23. Development Roadmap (90 Days)',
    content: `
- **Days 1-15:** Database schema, Auth, Dashboard UI.
- **Days 16-45:** Core Canvas Engine (Drag & drop, element rendering, styling logic).
- **Days 46-60:** AI Integrations (Gemini API for text/layout generation).
- **Days 61-75:** Publishing Pipeline (JSON to HTML compiler, Subdomain routing).
- **Days 76-90:** Templates, QA, Bug Fixing, Beta Launch.
    `
  },
  {
    id: '24-risks',
    title: '24. Risk List & Solutions',
    content: `
- **Risk:** Canvas performance degrades with complex pages.
  - *Solution:* Use virtual DOM optimization, debounce style updates, avoid deep recursive re-renders.
- **Risk:** High AI API costs from user abuse.
  - *Solution:* Implement strict rate limiting and token quotas per user tier.
- **Risk:** Malicious code injection on published sites.
  - *Solution:* Strict HTML sanitization; do not allow arbitrary <script> tags unless on a paid tier with isolated domains.
- **Risk:** Custom domain SSL provisioning fails.
  - *Solution:* Use robust providers like Cloudflare for SaaS or Let's Encrypt with automated retry queues.
    `
  }
];
