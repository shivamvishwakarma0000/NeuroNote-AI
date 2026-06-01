# Deployment Plan

## Recommended MVP Deployment

```txt
Frontend: Vercel
Backend: Render
Database: Neon PostgreSQL
Storage: Cloudinary
```

## Frontend

1. Set `NEXT_PUBLIC_API_BASE_URL`.
2. Run `npm run build`.
3. Deploy the Next.js app.
4. Verify PWA install prompt, manifest, and offline shell.

## Backend

1. Create a Spring Boot service with Java 21.
2. Configure PostgreSQL connection variables.
3. Enable CORS for the frontend domain.
4. Configure JWT secret and Google OAuth credentials.
5. Add OpenAI and Gemini API keys.

## Database

1. Create a managed PostgreSQL instance.
2. Run schema migrations with Flyway.
3. Enable daily backups.
4. Add indexes for note search and extracted OCR text.

## Security Checklist

- Store JWT refresh tokens as hashes.
- Never expose AI provider keys to the frontend.
- Validate upload MIME types and file sizes.
- Rate-limit AI and OCR endpoints.
- Use HTTPS-only cookies for refresh tokens.
- Keep offline data scoped to the current browser profile.
