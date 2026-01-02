# Deployment Guide für OneApp

Dieser Guide hilft dir, OneApp auf verschiedenen Plattformen zu deployen.

## 📋 Vorbereitung

Bevor du deployest, stelle sicher, dass:

1. **Umgebungsvariablen** - Kopiere `.env.example` nach `.env` und fülle alle Werte aus
2. **Datenbank** - Stelle sicher, dass eine Produktionsdatenbank verfügbar ist
3. **API-Schlüssel** - Sammle alle benötigten API-Schlüssel (Google Maps, Stripe, etc.)
4. **Domain** - Stelle sicher, dass du eine Domain hast (z.B. `oneapp.de`)

## ☁️ Vercel (Empfohlen)

### Voraussetzungen
- Vercel Account (kostenlos)
- GitHub Account

### Schritte

1. **Repository pushen**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/oneapp.git
   git push -u origin main
   ```

2. **In Vercel importieren**
   - Gehe zu [vercel.com](https://vercel.com)
   - Klicke auf "Add New Project"
   - Importiere dein GitHub-Repository

3. **Umgebungsvariablen konfigurieren**
   - Im Deployment-Tab, klicke auf "Environment Variables"
   - Füge alle Variablen aus `.env.example` hinzu
   - Speichere die Konfiguration

4. **Domain hinzufügen**
   - Klicke auf "Domains"
   - Klicke auf "Add Domain"
   - Gib deine Domain ein und folge den DNS-Anweisungen

5. **Deployen**
   - Vercel wird automatisch deployen
   - Du erhältst eine HTTPS-URL: `https://oneapp.vercel.app`

### Vercel Postgres (empfohlen für Produktion)
```bash
# In .env ändern:
DATABASE_URL="postgresql://user:password@host:5432/oneapp?schema=public"

# Vercel Postgres erstellen:
# Vercel Dashboard → Storage → Postgres → Create Database

# Verbindung herstellen:
# Database Settings → .env → Copy connection string
```

## 🚂 Railway

### Voraussetzungen
- Railway Account
- GitHub Account

### Schritte

1. **Railway CLI installieren**
   ```bash
   bun install -g railway
   ```

2. **Login**
   ```bash
   railway login
   ```

3. **Neues Projekt erstellen**
   ```bash
   railway init
   ```

4. **Services hinzufügen**
   ```bash
   # PostgreSQL Datenbank
   railway add postgres

   # Redis (optional für Caching)
   railway add redis
   ```

5. **Umgebungsvariablen setzen**
   ```bash
   railway variables set JWT_SECRET "your-secret-here"
   railway variables set NEXT_PUBLIC_APP_URL "https://your-app.railway.app"
   ```

6. **Deployen**
   ```bash
   railway up
   ```

7. **Custom Domain**
   - Railway Dashboard → Settings → Domains
   - Füge deine Domain hinzu

## 🐳 Docker

### Voraussetzungen
- Docker installiert
- Docker Registry (Docker Hub, GitHub Container Registry)

### Schritte

1. **Dockerfile erstellen**
   ```dockerfile
   # Multi-Stage Build
   FROM node:18-alpine AS base

   # Dependencies
   FROM base AS deps
   RUN apk add --no-cache libc6-compat
   WORKDIR /app
   COPY package*.json ./
   RUN bun install

   # Builder
   FROM base AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules /app/node_modules
   COPY . .
   RUN bun run build

   # Runner
   FROM base AS runner
   WORKDIR /app
   ENV NODE_ENV production
   COPY --from=builder /app/public ./public
   COPY --from=builder --from=deps /app/node_modules ./node_modules
   COPY --from=builder /app/.next/standalone ./
   COPY --from=builder /app/.next/static ./.next/static

   EXPOSE 3000
   ENV PORT 3000
   CMD ["node", "server.js"]
   ```

2. **docker-compose.yml erstellen**
   ```yaml
   version: '3.8'

   services:
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         - DATABASE_URL=${DATABASE_URL}
         - JWT_SECRET=${JWT_SECRET}
       depends_on:
         - db

     db:
       image: postgres:15-alpine
       environment:
         - POSTGRES_USER=oneapp
         - POSTGRES_PASSWORD=oneapp_password
         - POSTGRES_DB=oneapp
       volumes:
         - postgres_data:/var/lib/postgresql/data

     redis:
       image: redis:7-alpine
       volumes:
         - redis_data:/data

   volumes:
     postgres_data:
     redis_data:
   ```

3. **Image bauen**
   ```bash
   docker build -t oneapp:latest .
   ```

4. **Container starten**
   ```bash
   docker-compose up -d
   ```

## 🔵 Netlify

### Voraussetzungen
- Netlify Account
- GitHub Account

### Schritte

1. **Netlify Build konfigurieren**
   Erstelle `netlify.toml`:
   ```toml
   [build]
     command = "bun run build"
     publish = ".next"

   [functions]
     node_bundler = "esbuild"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

2. **Deployen**
   - Gehe zu [netlify.com](https://netlify.com)
   - "Add new site" → "Import from GitHub"
   - Wähle dein Repository
   - Konfiguriere Build-Einstellungen
   - Deployen

## ⚙️ Produktionseinstellungen

### Next.js Konfiguration

In `next.config.ts`:
```typescript
const nextConfig = {
  output: 'standalone', // Für Docker
  compress: true, // Kompression aktivieren
  swcMinify: true, // SWC Minifizierung
  images: {
    domains: ['your-cdn-domain.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'your-cdn-domain.com',
      },
    ],
  },
}

export default nextConfig
```

### Performance

1. **Caching aktivieren**
   - Redis für Sitzungen
   - CDN für statische Assets
   - Edge Caching für API

2. **Monitoring einrichten**
   - Sentry für Fehlerüberwachung
   - Vercel Analytics
   - Datadog für APM

3. **Load Balancing**
   - Vercel/Railway bieten dies automatisch
   - Für Docker: Nginx oder Cloud Load Balancer

### Sicherheit

1. **Umbegungsvariablen**
   ```bash
   # Immer .env nutzen, niemals .env committen
   # Produktionssecrets in CI/CD konfigurieren
   ```

2. **HTTPS erzwingen**
   ```typescript
   // middleware.ts
   import { NextResponse } from 'next/server'

   export function middleware(request: Request) {
     const url = request.nextUrl.clone()

     // Redirect zu HTTPS
     if (url.protocol === 'http:' && process.env.NODE_ENV === 'production') {
       url.protocol = 'https:'
       return NextResponse.redirect(url)
     }

     return NextResponse.next()
   }
   ```

3. **Rate Limiting**
   - Implementiere Rate Limiting für alle API-Endpunkte
   - Nutze Upstash Redis oder Cloudflare

4. **CORS konfigurieren**
   ```typescript
   // next.config.ts
   module.exports = {
     async headers() {
       return [
         {
           source: '/api/:path*',
           headers: [
             { key: 'Access-Control-Allow-Origin', value: 'https://your-domain.com' },
             { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT' },
           { key: 'Access-Control-Allow-Headers', value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Authorization' },
           ],
         },
       ]
     },
   }
   ```

## 📊 Monitoring

### Sentry Error Tracking

```bash
bun add @sentry/nextjs
```

```typescript
// sentry.client.config.ts
import * as Sentry from "@sentry/nextjs"

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
})
```

### Vercel Analytics

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <Analytics />
        {children}
      </body>
    </html>
  )
}
```

## 🔍 Debugging in Produktion

### Logs

- **Vercel**: Dashboard → Functions → Logs
- **Railway**: CLI → `railway logs`
- **Docker**: `docker-compose logs -f`

### Database

```bash
# Prisma Studio
bunx prisma studio

# Querys analysieren
bunx prisma db pull
```

## 🚨 Häufige Deploy-Probleme

### 1. Build-Fehler
```
Lösung: Lokal bauen mit `bun run build`
```

### 2. Environment Variables nicht gefunden
```
Lösung: Alle Variablen in Platform Dashboard hinzufügen
```

### 3. Datenbankverbindungsfehler
```
Lösung: DATABASE_URL überprüfen, SSL-Zertifikate prüfen
```

### 4. API-Routen 404
```
Lösung: Trailing Slashes in next.config.ts prüfen
```

## 📚 Nützliche Links

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Docker Deployment](https://docs.docker.com/engine/deploy/)
- [Prisma Deployment](https://www.prisma.io/docs/guides/deployment)

## 🎉 Post-Deployment

Nach erfolgreichem Deployment:

1. **Alle Funktionen testen**
   - Login/Registrierung
   - Produkt-Suche
   - Warenkorb & Checkout
   - Händler-Dashboard
   - Admin-Panel

2. **Performance-Check**
   - Lighthouse Score: 90+
   - Core Web Vitals: < 2.5s

3. **Security-Check**
   - SSL-Überprüfung
   - Penetration Test
   - Header-Sicherheit prüfen

4. **Backup-Strategie**
   - Datenbank-Backups automatisieren
   - Cloud-Snapshots einrichten
   - Recovery-Plan dokumentieren

Viel Erfolg bei deinem Deployment! 🚀
