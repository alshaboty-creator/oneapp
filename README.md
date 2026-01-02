# OneApp - Lokale E-Commerce Plattform

Eine moderne E-Commerce Plattform für lokale Geschäfte, komplett auf Deutsch.

## 🌟 Features

### Für Kunden
- 🔍 **Store-Suche** - Geografische Suche und Filter nach Kategorie, Entfernung und Bewertung
- 🛒 **Warenkorb** - Produkte hinzufügen, Mengen ändern, Gutscheine anwenden
- 📦 **Bestellungen** - Vollständige Bestellhistorie mit Live-Tracking
- ❤️ **Favoriten** - Produkte und Geschäfte speichern
- ⭐ **Bewertungen** - Verifizierte Kundenbewertungen
- 📍 **Kartenansicht** - Interaktive Karte mit allen Geschäften

### Für Händler
- 📊 **Dashboard** - Umsatz, Bestellungen und Kundenübersicht
- 🛍️ **Produktverwaltung** - Produkte erstellen, bearbeiten, Varianten
- 📦 **Bestellmanagement** - Bestellungen annehmen, Status ändern
- 🎯 **Analytics** - Top-Produkte, Verkaufsstatistiken
- ⚠️ **Lagerwarnungen** - Benachrichtigungen bei niedrigem Lagerbestand

### Für Admins
- 🏢 **Shop-Genehmigungen** - Neue Geschäfte prüfen
- 🎫 **Support-Tickets** - Kundenanfragen beantworten
- 👥 **Benutzerverwaltung** - Alle Benutzer verwalten
- 📈 **Plattform-Statistiken** - Umsatz, Geschäfte, Bestellungen

## 🚀 Schnellstart

### Voraussetzungen
- Node.js 18+ 
- Bun oder npm
- PostgreSQL (oder SQLite für Entwicklung)

### Installation

```bash
# Repository klonen
git clone https://github.com/username/oneapp.git
cd oneapp

# Abhängigkeiten installieren
bun install

# Umgebungsvariablen erstellen
cp .env.example .env

# Datenbank initialisieren
bun run db:push

# Seed-Daten erstellen (Demo-Benutzer, Stores, Produkte)
bun run seed.ts

# Entwicklungsserver starten
bun run dev
```

Die Anwendung ist jetzt unter http://localhost:3000 verfügbar.

## 📂 Projektstruktur

```
oneapp/
├── prisma/
│   └── schema.prisma          # Datenbankschema
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/              # API-Routen
│   │   │   ├── auth/
│   │   │   ├── stores/
│   │   │   ├── products/
│   │   │   ├── orders/
│   │   │   ├── reviews/
│   │   │   ├── coupons/
│   │   │   └── addresses/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── products/[id]/
│   │   ├── stores/[id]/
│   │   ├── search/
│   │   ├── map/
│   │   ├── help/
│   │   ├── notifications/
│   │   ├── profile/
│   │   ├── merchant/
│   │   └── admin/
│   ├── components/
│   │   └── ui/             # Shadcn/ui Komponenten
│   ├── contexts/              # React Contexts
│   │   └── CartContext.tsx
│   ├── lib/
│   │   └── db.ts             # Prisma Client
│   └── styles/                # Globale Styles
├── public/                     # Statische Dateien
├── .env.example               # Umgebungsvariablen
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## 🔧 Umgebungsvariablen

Kopiere `.env.example` nach `.env` und konfiguriere die Werte:

```env
# Database
DATABASE_URL="file:./dev.db"

# JWT Secret (in Production ändern!)
JWT_SECRET="your-secret-key-change-this-in-production"

# Application
NEXT_PUBLIC_APP_NAME="OneApp"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Google Maps (optional)
NEXT_PUBLIC_GOOGLE_MAPS_KEY="your-google-maps-api-key"

# Email (optional)
SMTP_HOST="smtp.example.com"
SMTP_PORT="587"
SMTP_USER="your-email@example.com"
SMTP_PASS="your-password"
```

## 📊 Datenbank-Schema

### Haupttabellen
- **User** - Benutzeraccounts (Kunde, Händler, Admin)
- **Store** - Geschäfte mit Standort und Statistiken
- **Product** - Produkte mit Varianten und Lagerbestand
- **Order** - Bestellungen mit Status-Tracking
- **OrderItem** - Bestellpositionen
- **Review** - Bewertungen für Stores und Produkte
- **Favorite** - Gespeicherte Favoriten
- **Coupon** - Gutscheincodes mit Validierung
- **Address** - Lieferadressen von Benutzern
- **Notification** - Benachrichtigungen

## 🔌 API-Endpunkte

### Authentifizierung
- `POST /api/auth/login` - Benutzer anmelden
- `POST /api/auth/register` - Benutzer registrieren

### Stores
- `GET /api/stores` - Alle Stores abrufen (mit Filtern)
- `GET /api/stores/[id]` - Store-Details abrufen

### Produkte
- `GET /api/products` - Alle Produkte abrufen (mit Filtern)
- `GET /api/products/[id]` - Produkt-Details abrufen

### Bestellungen
- `GET /api/orders` - Bestellungen eines Benutzers abrufen
- `POST /api/orders` - Neue Bestellung erstellen
- `PUT /api/orders/[id]/status` - Bestellstatus ändern

### Bewertungen
- `GET /api/reviews` - Bewertungen abrufen
- `POST /api/reviews` - Neue Bewertung erstellen

### Gutscheine
- `POST /api/coupons/validate` - Gutschein validieren

### Adressen
- `GET /api/addresses` - Adressen abrufen
- `POST /api/addresses` - Neue Adresse erstellen
- `PUT /api/addresses` - Adresse aktualisieren
- `DELETE /api/addresses` - Adresse löschen

## 👤 Demo-Zugangsdaten

```
Kunde:
  E-Mail: customer@oneapp.de
  Passwort: customer123

Händler:
  E-Mail: merchant@oneapp.de
  Passwort: merchant123

Admin:
  E-Mail: admin@oneapp.de
  Passwort: admin123
```

## 🎨 Design-System

- **Farben**: Primäre Farben für verschiedene Elemente
- **Typografie**: Inter Font für alle Texte
- **Spacing**: Konsistentes Raster für Layouts
- **Responsive**: Mobile-First Ansatz
- **Dark Mode**: Vorbereitet für zukünftige Implementierung

## 🛠️ Entwicklungs-Skripte

```bash
# Entwicklungsserver starten
bun run dev

# Produktion erstellen
bun run build

# Produktion starten
bun run start

# Datenbank-Migrationen
bun run db:push

# Datenbank aktualisieren
bun run db:migrate

# Seed-Daten erstellen
bun run seed.ts

# Linting
bun run lint
```

## 📱 Unterstützte Browser

- Chrome/Edge (empfohlen)
- Firefox
- Safari
- Opera

## 🔒 Sicherheit

- JWT-Token für Authentifizierung
- BCrypt für Passwort-Hashing
- SQL-Injection Schutz durch Prisma
- XSS-Schutz durch React
- CORS-Konfiguration

## 🚀 Deployment

### Vercel (empfohlen)

```bash
# Installiere Vercel CLI
bun install -g vercel

# Projekt deployen
vercel
```

### Railway

```bash
# Railway CLI installieren
bun install -g railway

# Projekt deployen
railway init
railway up
```

### Docker

```bash
# Image bauen
docker build -t oneapp .

# Container starten
docker run -p 3000:3000 -e DATABASE_URL="your-db-url" oneapp
```

## 📄 Lizenz

MIT License - Siehe LICENSE Datei für Details.

## 🤝 Beitragen

Beiträge sind willkommen! Bitte erstelle einen Pull Request oder öffne ein Issue.

## 📞 Support

- E-Mail: support@oneapp.de
- GitHub Issues: https://github.com/username/oneapp/issues
- Dokumentation: https://docs.oneapp.de

## 🗺️ Roadmap

- [ ] Push-Benachrichtigungen
- [ ] Dark Mode
- [ ] Mehrsprachigkeit
- [ ] Erweiterte Admin-Features
- [ ] Mobile App (React Native/Flutter)

## 💡 Tipps für Händler

1. **Professionelle Bilder** - Verwende hochwertige Fotos für deine Produkte
2. **Gute Beschreibungen** - Schreibe detaillierte Produktbeschreibungen
3. **Wettbewerbsfähige Preise** - Preise mit lokalen Wettbewerbern vergleichen
4. **Schneller Support** - Reagiere schnell auf Kundenanfragen
5. **Aktuelle Angebote** - Erstelle regelmäßige Aktionen und Gutscheine

## 💼 Business-Modell

OneApp verwendet ein Abonnement-Modell für Händler:

| Plan        | Preis/Monat | Features                                    |
|-------------|---------------|---------------------------------------------|
| Basic       | 0€           | Grundfunktionen, max 10 Produkte          |
| Standard    | 29€          | Alle Features, max 100 Produkte            |
| Premium     | 79€          | Prioriierter Support, unbegrenzte Produkte |
| Enterprise  | Kontakt       | Individuelle Lösung, Support vor Ort   |

---

**Erstellt mit ❤️ von OneApp Team**
