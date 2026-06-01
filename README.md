# NeuroNote AI

Mobile-first AI note-taking website and installable PWA optimized for Samsung Galaxy S23 Ultra, S-Pen workflows, and responsive use across phones, tablets, and desktops.

## Current MVP

- Next.js 15 App Router with TypeScript
- Tailwind CSS mobile-first UI
- PWA manifest and service worker
- Bottom navigation: Home, Notes, Draw, AI, Profile
- Local notes with autosave to browser storage
- Instant inline math detection for simple `2 + 2 = ?` prompts
- S-Pen/finger-friendly drawing canvas using Pointer Events
- AI assistant UI and smart selection menu scaffolding
- Light/dark theme toggle

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

Open the app at `http://localhost:3000` after starting the dev server.

## Architecture

```txt
Next.js PWA
  - mobile UI
  - drawing canvas
  - offline cache
  - autosave queue
  - instant math

Spring Boot API
  - auth
  - notes sync
  - AI provider gateway
  - OCR/PDF orchestration

PostgreSQL
  - users
  - notes
  - folders/categories
  - drawings
  - PDFs
  - voice transcripts
  - AI request history
```

## Backend Plan

The backend should live in a separate `neuronote-api` Spring Boot service and expose REST APIs for auth, notes, folders, drawing sync, OCR, PDF annotations, AI actions, and offline sync.

Recommended production stack:

- Frontend: Vercel or Netlify
- Backend: Render, Railway, Fly.io, AWS, or DigitalOcean
- Database: Neon PostgreSQL, Supabase, Railway, Render, or AWS RDS
- Storage: Cloudinary or S3-compatible object storage

## Environment Variables

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080

SPRING_DATASOURCE_URL=
SPRING_DATASOURCE_USERNAME=
SPRING_DATASOURCE_PASSWORD=
JWT_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
AI_PROVIDER=openai
OPENAI_API_KEY=
GEMINI_API_KEY=
CLOUDINARY_URL=
```

## Database Schema

See [docs/database-schema.sql](./docs/database-schema.sql).

## API Design

See [docs/api-design.md](./docs/api-design.md).

## Build Roadmap

1. Frontend MVP and PWA shell
2. Spring Boot auth and user profile
3. PostgreSQL notes, folders, and categories
4. Offline IndexedDB sync queue
5. Drawing persistence and handwriting OCR
6. AI explain/summarize/solve provider gateway
7. PDF upload, highlighting, and AI selection
8. Voice notes and production deployment
