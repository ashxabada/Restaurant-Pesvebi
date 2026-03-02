# Restaurant Pesvebi

A high-end interactive web application for Restaurant Pesvebi in Borjomi, Georgia.

## Features
- **Landing Page**: Hero section with restaurant branding, about section, reels/video section, social/contact links
- **Menu Page**: Categorized menu with list/grid view, dietary filters (vegan, vegetarian, fasting), item detail modals
- **Order Page**: Cart-like order system with quantity controls, show-to-waiter functionality
- **Admin Panel**: Full CMS for managing menu items and site settings, protected by password auth, mobile-responsive
- **Multi-language**: Georgian (ka), English (en), Russian (ru) support

## Architecture
- **Frontend**: React + Vite, Tailwind CSS, Framer Motion, custom hooks
- **Backend**: Express.js with session-based auth
- **Database**: PostgreSQL via Drizzle ORM
- **File Uploads**: Multer (memory storage) -> stored as base64 in database for persistence across deployments

## Data Model
- `menu_items`: Restaurant dishes with multi-language names, descriptions, prices, dietary flags, allergens
- `site_settings`: Key-value store for CMS content (hero image, restaurant name, about text, reels subtitle, social links, etc.)
- `uploaded_files`: Persistent file storage (id, filename, mimeType, base64 data). Served via `/api/files/:id`

## Key Files
- `shared/schema.ts`: Drizzle schema definitions
- `server/routes.ts`: API endpoints (auth, menu CRUD, settings, file upload/serve)
- `server/storage.ts`: Database storage layer
- `server/seed.ts`: Initial data seeding
- `client/src/App.tsx`: Main app with tab navigation
- `client/src/pages/landing-page.tsx`: Landing/home page
- `client/src/pages/menu-page.tsx`: Menu browsing
- `client/src/pages/order-page.tsx`: Order management
- `client/src/pages/admin-panel.tsx`: Admin CMS (mobile-responsive)
- `client/src/hooks/use-language.tsx`: i18n context
- `client/src/hooks/use-order.ts`: Order state management
- `client/src/lib/constants.ts`: Translations
- `client/src/lib/types.ts`: TypeScript interfaces

## Security
- Zod validation on all menu item create/update routes
- File upload restricted to images and videos only (MIME type check)
- Session cookies use httpOnly and sameSite: lax
- Admin auth via express-session with configurable password

## Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Express session secret
- `ADMIN_PASSWORD`: Admin panel password

## Custom Theme
- Colors: cream (#F8F5F0), burgundy (#6B2737), gold (#C9A84C), charcoal (#1A1A1A), stone (#5C5C5C)
- Fonts: Inter (sans), Playfair Display (serif)
- Glass morphism effects for navigation
