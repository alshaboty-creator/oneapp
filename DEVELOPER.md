# OneApp - Entwickler-Dokumentation

Dieses Dokument ist für Entwickler gedacht, die an OneApp mitarbeiten oder erweitern möchten.

## 📋 Inhaltsverzeichnis

- [Schnellstart](#schnellstart)
- [Technischer Stack](#technischer-stack)
- [Projektstruktur](#projektstruktur)
- [API-Dokumentation](#api-dokumentation)
- [Datenbank-Schema](#datenbank-schema)
- [Komponenten-Bibliothek](#komponenten-bibliothek)
- [Code-Standards](#code-standards)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## 🚀 Schnellstart

### 1. Projekt einrichten

```bash
# Repository klonen
git clone <repo-url>
cd oneapp

# Abhängigkeiten installieren
bun install

# Umgebungsvariablen erstellen
cp .env.example .env
# .env mit deinen Werten bearbeiten

# Datenbank initialisieren
bun run db:push

# Seed-Daten laden
bun run db:seed

# Entwicklungsserver starten
bun run dev
```

Die Anwendung läuft nun unter http://localhost:3000

### 2. Nützliche Befehle

```bash
# Code formatieren
bun run format

# Typescript prüfen
bun run type-check

# Linting
bun run lint

# Datenbank öffnen
bun run db:studio

# Migration anwenden
bun run db:migrate

# Seed-Daten neu erstellen
bun run db:seed

# Datenbank zurücksetzen
bun run db:reset

# Build für Produktion
bun run build

# Produktion starten
bun run start
```

## 💻 Technischer Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Sprache**: TypeScript
- **Styling**: Tailwind CSS
- **UI-Komponenten**: shadcn/ui (Radix UI)
- **State Management**: React Context (Cart), Zustand (optional)
- **Icons**: Lucide React
- **Formulierung**: React Hook Form + Zod

### Backend
- **API**: Next.js API Routes
- **Datenbank**: PostgreSQL (Prisma ORM)
- **Authentifizierung**: JWT (jose)
- **Passwort-Hashing**: BCrypt
- **Validierung**: Zod

### Entwicklungstools
- **Package Manager**: Bun
- **Runtime**: Node.js 18+
- **IDE**: VS Code (empfohlen)
- **Git**: GitHub

## 📂 Projektstruktur

### App Router (`src/app/`)

```
app/
├── (root)                 # Hauptlayout
│   ├── layout.tsx          # Wurzellayout
│   ├── page.tsx            # Homepage
│   ├── not-found.tsx        # 404 Seite
│   └── globals.css         # Globale Styles
├── api/                   # API-Endpunkte
│   ├── auth/
│   │   ├── login/route.ts
│   │   └── register/route.ts
│   ├── stores/
│   │   ├── route.ts         # GET: Alle Stores
│   │   └── [id]/route.ts   # GET: Store Details
│   ├── products/
│   │   ├── route.ts         # GET: Alle Produkte
│   │   └── [id]/route.ts    # GET: Produkt Details
│   ├── orders/
│   │   ├── route.ts         # GET: Benutzer-Orders
│   │   ├── route.ts         # POST: Neue Bestellung
│   │   └── [id]/status/route.ts # PUT: Status ändern
│   ├── reviews/
│   │   └── route.ts         # GET/POST: Bewertungen
│   ├── coupons/
│   │   └── validate/route.ts # POST: Gutschein prüfen
│   └── addresses/
│       └── route.ts         # GET/POST/PUT/DELETE: Adressen
├── cart/page.tsx           # Warenkorb
├── checkout/page.tsx        # Checkout
├── login/page.tsx          # Login
├── register/page.tsx        # Registrierung
├── profile/                # Benutzerprofil
│   ├── page.tsx            # Profilübersicht
│   ├── orders/page.tsx      # Bestellungen
│   ├── settings/           # Einstellungen
│   └── notifications/page.tsx
├── merchant/page.tsx        # Händler-Dashboard
├── admin/page.tsx          # Admin-Panel
├── search/page.tsx         # Suche
├── map/page.tsx           # Kartenansicht
└── help/page.tsx           # Hilfecenter
```

### Andere wichtige Ordner

```
src/
├── components/             # Wiederverwendbare Komponenten
│   └── ui/              # shadcn/ui Komponenten
├── contexts/              # React Contexts
│   └── CartContext.tsx  # Warenkorb-Global State
├── lib/                  # Utility-Funktionen
│   └── db.ts           # Prisma Client
├── styles/               # Zusätzliche Styles
└── types/               # TypeScript Typen (optional)
```

## 🔌 API-Dokumentation

### Authentifizierung

#### POST /api/auth/login
Anmeldung eines Benutzers und JWT-Token-Generierung.

**Request Body:**
```typescript
{
  email: string
  password: string
}
```

**Response:**
```typescript
{
  user: {
    id: string
    email: string
    fullName: string
    role: 'customer' | 'merchant' | 'admin'
  }
  token: string  // JWT für zukünftige Requests
}
```

#### POST /api/auth/register
Neuen Benutzer erstellen.

**Request Body:**
```typescript
{
  email: string
  password: string
  fullName: string
  phone?: string
}
```

### Stores

#### GET /api/stores
Geschäfte abrufen mit Filtern.

**Query Parameter:**
- `category` - 'all' | 'restaurant' | 'grocery' | 'fashion' | 'electronics'
- `q` - Suchbegriff
- `isOpen` - 'true' | 'false'
- `page` - Seitennummer (default: 1)
- `limit` - Anzahl pro Seite (default: 10)
- `lat` - Benutzer-Latitude (für geografische Suche)
- `lng` - Benutzer-Longitude
- `radius` - Suchradius in km (default: 5)

**Response:**
```typescript
{
  stores: Store[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}
```

#### GET /api/stores/[id]
Einzelnes Geschäft abrufen.

**Response:**
```typescript
{
  store: Store
  reviews: Review[]
  featuredProducts: Product[]
}
```

### Produkte

#### GET /api/products
Produkte abrufen mit Filtern.

**Query Parameter:**
- `categoryId` - Produkt-Kategorie
- `q` - Suchbegriff
- `minPrice` - Mindestpreis
- `maxPrice` - Maximalpreis
- `sort` - 'newest' | 'price_asc' | 'price_desc' | 'rating' | 'popular'
- `page` - Seitennummer
- `limit` - Anzahl pro Seite
- `storeId` - Produkte eines bestimmten Stores

**Response:**
```typescript
{
  products: Product[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}
```

### Bestellungen

#### GET /api/orders
Benutzerbestellungen abrufen.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameter:**
- `status` - Bestellstatus
- `page` - Seitennummer
- `limit` - Anzahl pro Seite

#### POST /api/orders
Neue Bestellung erstellen.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```typescript
{
  storeId: string
  items: Array<{
    productId: string
    quantity: number
    variantDetails?: string
    notes?: string
  }>
  deliveryAddress: {
    fullAddress: string
    city: string
    building?: string
    floor?: string
    apartment?: string
  }
  deliveryLatitude?: number
  deliveryLongitude?: number
  customerPhone: string
  customerName: string
  paymentMethod: 'cash' | 'card' | 'paypal'
  customerNotes?: string
  couponCode?: string
}
```

**Response:**
```typescript
{
  order: Order
  message: string
}
```

#### PUT /api/orders/[id]/status
Bestellstatus ändern.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```typescript
{
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'out_for_delivery' | 'delivered' | 'cancelled'
  storeNotes?: string
  cancellationReason?: string
}
```

### Bewertungen

#### GET /api/reviews
Bewertungen abrufen.

**Query Parameter:**
- `productId` - Produkt-ID
- `storeId` - Store-ID
- `page` - Seitennummer
- `limit` - Anzahl pro Seite

#### POST /api/reviews
Neue Bewertung erstellen.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```typescript
{
  productId?: string
  storeId?: string
  orderId?: string
  rating: number  // 1-5
  comment?: string
  images?: string[]
}
```

### Gutscheine

#### POST /api/coupons/validate
Gutschein validieren.

**Request Body:**
```typescript
{
  code: string
  storeId: string
  orderTotal: number
}
```

**Response:**
```typescript
{
  valid: boolean
  coupon?: {
    id: string
    code: string
    description: string
    discountType: 'percentage' | 'fixed'
    discountValue: number
  }
  discount: number
  message?: string
}
```

## 🗄️ Datenbank-Schema

### User
```typescript
interface User {
  id: string
  email: string
  fullName: string
  passwordHash: string
  phone?: string
  role: 'customer' | 'merchant' | 'admin'
  isActive: boolean
  isEmailVerified: boolean
  avatarUrl?: string
  lastLogin?: DateTime
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Store
```typescript
interface Store {
  id: string
  ownerId: string
  slug: string
  name: string
  description?: string
  category: string
  logoUrl?: string
  coverUrl?: string
  latitude: number
  longitude: number
  address: string
  city: string
  phone?: string
  whatsapp?: string
  email?: string
  isActive: boolean
  isVerified: boolean
  isOpen: boolean
  businessHours?: string  // JSON
  minimumOrder: number
  deliveryFee: number
  deliveryRadius: number
  estimatedDeliveryTime: number
  subscriptionPlan: 'basic' | 'standard' | 'premium'
  averageRating: number
  totalReviews: number
  totalOrders: number
  totalSales: number
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Product
```typescript
interface Product {
  id: string
  storeId: string
  name: string
  slug: string
  description?: string
  price: number
  oldPrice?: number
  stockQuantity: number
  category: string
  subcategory?: string
  tags?: string
  mainImage?: string
  images?: string  // JSON Array
  variants?: string  // JSON
  status: 'available' | 'out_of_stock' | 'discontinued'
  isActive: boolean
  isFeatured: boolean
  views: number
  sales: number
  averageRating: number
  totalReviews: number
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Order
```typescript
interface Order {
  id: string
  orderNumber: string
  customerId: string
  storeId: string
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'out_for_delivery' | 'delivered' | 'cancelled'
  subtotal: number
  deliveryFee: number
  discount: number
  tax: number
  total: number
  deliveryAddress: string  // JSON
  deliveryLatitude?: number
  deliveryLongitude?: number
  customerPhone: string
  customerName: string
  paymentMethod: string
  paymentStatus: 'pending' | 'paid' | 'refunded'
  couponCode?: string
  customerNotes?: string
  storeNotes?: string
  cancellationReason?: string
  estimatedDeliveryTime: DateTime
  confirmedAt?: DateTime
  preparedAt?: DateTime
  deliveredAt?: DateTime
  cancelledAt?: DateTime
  paidAt?: DateTime
  createdAt: DateTime
  updatedAt: DateTime
}
```

## 🧩 Komponenten-Bibliothek

### Verfügbare UI-Komponenten (shadcn/ui)

- Accordion
- Alert
- Avatar
- Badge
- Button
- Calendar
- Card
- Checkbox
- Dialog
- Dropdown Menu
- Form
- Input
- Label
- Menubar
- Navigation Menu
- Popover
- Progress
- Radio Group
- Scroll Area
- Select
- Separator
- Slider
- Switch
- Table
- Tabs
- Textarea
- Toast
- Toggle
- Tooltip

### Verwendung

```typescript
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function ExampleForm() {
  return (
    <form className="space-y-4">
      <Input placeholder="Deine E-Mail" />
      <Button type="submit">Absenden</Button>
    </form>
  )
}
```

## 📐 Code-Standards

### TypeScript-Konventionen

1. **Typs explizit angeben**
   ```typescript
   // ✅ Gut
   const name: string = 'OneApp'

   // ❌ Schlecht
   const name = 'OneApp'
   ```

2. **Interfaces für Objekte**
   ```typescript
   interface User {
     id: string
     name: string
   }
   ```

3. **Generics nutzen**
   ```typescript
   // ✅ Gut
   function getData<T>(url: string): Promise<T>

   // ❌ Schlecht
   function getData(url: string): Promise<any>
   ```

### Naming Conventions

1. **Variablen**: camelCase
   ```typescript
   const userName = 'John'
   const isActive = true
   ```

2. **Funktionen**: camelCase
   ```typescript
   function getUserById(id: string)
   function calculateTotal(items: OrderItem[])
   ```

3. **Klassen**: PascalCase
   ```typescript
   class UserService
   class OrderRepository
   ```

4. **Interfaces/Types**: PascalCase
   ```typescript
   interface User
   type OrderStatus
   ```

### React-Best Practices

1. **Komponenten als separate Files**
   ```typescript
   // ✅ Gut
   export default function Header()

   // ❌ Schlecht
   const page = () => {
     return <div>...</div>
   }
   ```

2. **Props definieren**
   ```typescript
   interface ButtonProps {
     label: string
     onClick: () => void
     disabled?: boolean
   }

   export default function Button({ label, onClick, disabled }: ButtonProps) {
     return (
       <button onClick={onClick} disabled={disabled}>
         {label}
       </button>
     )
   }
   ```

3. **Client Components nur wenn nötig**
   ```typescript
   // ✅ Gut - Server Component (Standard)
   export default function HomePage()

   // Nur wenn Interaktion oder Hooks nötig
   'use client'

   export default function InteractiveComponent()
   ```

## 🧪 Testing

### Unit Tests

```typescript
// tests/lib/utils.test.ts
import { calculateDistance } from '@/lib/utils'

describe('calculateDistance', () => {
  it('should calculate distance between two points', () => {
    const result = calculateDistance(52.5200, 13.4050, 52.5210, 13.4060)
    expect(result).toBeCloseTo(0.7, 1) // ~700m
  })
})
```

### Integration Tests

```typescript
// tests/api/auth.test.ts
import { POST as login } from '@/app/api/auth/login/route'

describe('POST /api/auth/login', () => {
  it('should return token for valid credentials', async () => {
    const request = new Request('http://localhost:3000/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'test@test.com', password: 'password' }),
    })

    const response = await login(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.token).toBeDefined()
  })
})
```

### E2E Tests

```typescript
// tests/e2e/checkout.spec.ts
import { test, expect } from '@playwright/test'

test('user can complete checkout', async ({ page }) => {
  await page.goto('http://localhost:3000')
  await page.click('text=Warenkorb')
  await page.click('text=Zur Kasse')
  await page.fill('[name="fullName"]', 'John Doe')
  await page.click('button:has-text("Bestellung abschließen")')

  await expect(page.locator('.success-message')).toBeVisible()
})
```

## 🐛 Troubleshooting

### Häufige Probleme

#### 1. Port 3000 bereits belegt
```bash
# Port ändern
bun run dev -p 3001

# Oder anderen Prozess beenden
lsof -ti:3000 | xargs kill -9
```

#### 2. Prisma-Verbindungsfehler
```bash
# Datenbank initialisieren
bun run db:push

# Verbindung testen
bun run db:migrate
```

#### 3. Build-Fehler
```bash
# Cache löschen
rm -rf .next
bun run build

# Dependencies aktualisieren
bun install
```

#### 4. TypeScript-Fehler
```bash
# Types prüfen
bun run type-check

# tsconfig.json zurücksetzen
rm tsconfig.json
bun run type-check
```

### Debugging

```bash
# Umgebungsvariablen prüfen
bun run env:dump  # Wenn installiert

# Logs anzeigen
tail -f dev.log  # Live-Logs
```

### Performance-Tipps

1. **Lazy Loading verwenden**
   ```typescript
   import dynamic from 'next/dynamic'

   const Map = dynamic(() => import('@/components/Map'), {
     ssr: false,
     loading: () => <div>Lädt Karte...</div>
   })
   ```

2. **Bilder optimieren**
   - WebP-Format nutzen
   - Größen anpassen
   - Lazy Loading

3. **Pagination implementieren**
   - Nur die Daten laden, die angezeigt werden

4. **Caching aktivieren**
   - Redis für häufig abgerufene Daten
   - CDN für statische Assets

## 📞 Ressourcen

- [Next.js Dokumentation](https://nextjs.org/docs)
- [Prisma Dokumentation](https://www.prisma.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide Icons](https://lucide.dev/)
- [TypeScript Handbuch](https://www.typescriptlang.org/docs/)

## 🤝 Beitragen

1. Issue erstellen
2. Code nach Style-Richtlinien formatieren
3. Tests hinzufügen
4. Dokumentation aktualisieren

---

**Viel Spaß beim Entwickeln! 🚀**
