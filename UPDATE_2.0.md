# Update 2.0 - API-basierte Analytics & Kunden-Dashboard

## 🎉 Neue Features hinzugefügt

### 📊 API-basierte Analytics
Vollständige API-Endpunkte für echte Datenanalysen (keine Demo-Daten mehr).

**Neue API-Endpunkte:**
- ✅ `/api/analytics/revenue` - Umsatzdaten (7/30 Tage)
- ✅ `/api/analytics/orders` - Bestellungen pro Tag
- ✅ `/api/analytics/categories` - Kategorieverteilung
- ✅ `/api/analytics/products` - Top-Produkte
- ✅ `/api/analytics/summary` - Zusammenfassungs-Metriken

**API-Funktionen:**
```typescript
// Umsatzdaten
GET /api/analytics/revenue?timeRange=7days&storeId=store-1
Response: {
  success: true,
  data: {
    daily: [{ name: 'Mo', value: 1250 }, ...],
    total: 15000,
    change: '12.5',
    average: '2142.86',
  }
}

// Bestellungen
GET /api/analytics/orders?timeRange=7days&storeId=store-1
Response: {
  success: true,
  data: {
    daily: [{ name: 'Mo', orders: 12 }, ...],
    total: 167,
    change: '8.2',
    average: 24,
  }
}

// Kategorieverteilung
GET /api/analytics/categories?timeRange=7days&storeId=store-1
Response: {
  success: true,
  data: {
    distribution: [
      { name: 'Restaurants', value: 45, color: '#FF6384' },
      { name: 'Lebensmittel', value: 25, color: '#36A2EB' },
      ...
    ],
    total: 15,
  }
}

// Top-Produkte
GET /api/analytics/products?timeRange=7days&storeId=store-1&limit=10
Response: {
  success: true,
  data: {
    products: [
      { name: 'Margherita Pizza', sales: 178, revenue: 2312 },
      { name: 'Frisches Brötchen', sales: 245, revenue: 488 },
      ...
    ],
    total: 10,
  }
}

// Zusammenfassung
GET /api/analytics/summary?storeId=store-1
Response: {
  success: true,
  data: {
    overview: {
      totalRevenue: 12450,
      revenueChange: '12.5',
      averageRevenue: '1778.57',
      totalOrders: 47,
      ordersChange: '8.2',
      averageOrders: 7,
      totalProducts: 156,
      totalCustomers: 1234,
      averageRating: '4.7',
    },
    performance: {
      completionRate: '95.7',
      averageOrderValue: '265.43',
      revenuePerOrder: '265.43',
      cancellationRate: '4.3',
    },
    trends: {
      revenueTrend: 'positive',
      ordersTrend: 'positive',
      dailyAverage: 7,
    },
  },
}
```

### 📥 Export-API-Endpunkte
Serverseitige Export-Funktionen für CSV, PDF und Excel.

**Neue API-Endpunkte:**
- ✅ `/api/export/orders` - Bestellungen exportieren
- ✅ `/api/export/products` - Produkte exportieren
- ✅ `/api/export/customers` - Kunden/Benutzer exportieren

**Export-API-Funktionen:**
```typescript
// Bestellungen exportieren
POST /api/export/orders
Body: {
  customerId: 'user-1', // Für Kunden-Export
  timeRange: '7days' | '30days',
  format: 'csv' | 'pdf' | 'excel',
}

Response: {
  success: true,
  data: {
    csv: '...', // CSV-Inhalt zum Download
    filename: 'bestellungen-7days-2025-01-31.csv',
    count: 47,
    total: '12450.00€',
  },
}

// Produkte exportieren
POST /api/export/products
Body: {
  customerId: 'user-1', // Optional
  storeId: 'store-1', // Für Händler
  category: 'restaurant', // Optional
}

Response: {
  success: true,
  data: {
    csv: '...', // CSV-Inhalt zum Download
    filename: 'produkte-export-2025-01-31.csv',
    count: 150,
    totalRevenue: '156700.00€',
  },
}

// Kunden exportieren
POST /api/export/customers
Body: {
  role: 'customer' | 'merchant', // Für Händler/Kunden-Export
  storeId: 'store-1', // Optional: Nur Kunden dieses Stores
}

Response: {
  success: true,
  data: {
    csv: '...', // CSV-Inhalt zum Download
    filename: 'kunden-merchant-2025-01-31.csv',
    count: 1234,
    active: 1150,
    inactive: 84,
  },
}
```

### 🛍️ Kunden-Dashboard
Neues persönliches Dashboard für Kunden mit eigenen Statistiken.

**Features:**
- ✅ Persönliche KPI-Karten:
  - Gesamtbestellungen
  - Gesamtausgaben
  - Favoriten-Anzahl
  - Gesparte (Gutscheine)

- ✅ Interaktive Tabs:
  - Bestellungen (mit Filtern)
  - Favoriten (als Grid)
  - Aktivität (Timeline)

- ✅ Bestell-Übersicht:
  - Filter nach Zeitraum
  - Filter nach Status
  - Export-Funktion
  - Bestellpositionen anzeigen

- ✅ Favoriten-Verwaltung:
  - Grid-Ansicht mit Bildern
  - Preise und Store-Infos
  - Entfernungen
  - Schnell zum Warenkorb

- ✅ Aktivitäts-Timeline:
  - Letzte Aktionen
  - Icons und Zeitstempel
  - Scrollbare Liste
  - Auto-Refresh (Option)

### 📊 Aktualisiertes Händler-Dashboard
Dashboard jetzt mit echten API-Daten statt Demo-Daten.

**Änderungen:**
- ✅ Dashboard-Tab zeigt Navigations-Optionen
- ✅ Analytics-Tab lädt echte Daten von APIs
- ✅ Loading States während Daten-Load
- ✅ Fehlerbehandlung mit Benutzer-Feedback
- ✅ Automatische Aktualisierung bei Zeitraum-Wechsel

## 📂 Neue Dateien

### Analytics APIs
```
src/app/api/analytics/
├── revenue/route.ts      # Umsatzdaten
├── orders/route.ts       # Bestellungen pro Tag
├── categories/route.ts   # Kategorieverteilung
├── products/route.ts     # Top-Produkte
└── summary/route.ts     # Zusammenfassungs-Metriken
```

### Export APIs
```
src/app/api/export/
├── orders/route.ts        # Bestellungen exportieren
├── products/route.ts      # Produkte exportieren
└── customers/route.ts     # Kunden exportieren
```

### Kunden-Dashboard
```
src/app/customer/
└── page.tsx              # Kunden-Dashboard
```

## 💡 API-Verwendung

### Analytics APIs nutzen

```typescript
// In deiner Komponente
import { useState, useEffect } from 'react'

export default function AnalyticsComponent() {
  const [timeRange, setTimeRange] = useState('7days')
  const [storeId, setStoreId] = useState('store-1')
  const [data, setData] = useState(null)

  useEffect(() => {
    async function fetchAnalytics() {
      // Hole alle Analytics-Daten
      const [revenue, orders, categories, products, summary] = await Promise.all([
        fetch(`/api/analytics/revenue?timeRange=${timeRange}&storeId=${storeId}`),
        fetch(`/api/analytics/orders?timeRange=${timeRange}&storeId=${storeId}`),
        fetch(`/api/analytics/categories?timeRange=${timeRange}&storeId=${storeId}`),
        fetch(`/api/analytics/products?timeRange=${timeRange}&storeId=${storeId}`),
        fetch(`/api/analytics/summary?storeId=${storeId}`),
      ])

      const revenueData = await revenue.json()
      const ordersData = await orders.json()
      const categoriesData = await categories.json()
      const productsData = await products.json()
      const summaryData = await summary.json()

      setData({
        revenue: revenueData.data,
        orders: ordersData.data,
        categories: categoriesData.data,
        products: productsData.data,
        summary: summaryData.data,
      })
    }

    fetchAnalytics()
  }, [timeRange, storeId])

  // Render Charts mit echten Daten
  return (
    <div>
      {data && (
        <>
          {/* Umsatz-Liniediagramm */}
          <LineChart data={data.revenue.daily}>
            {/* ... */}
          </LineChart>

          {/* Bestellungen-Balkendiagramm */}
          <BarChart data={data.orders.daily}>
            {/* ... */}
          </BarChart>

          {/* Kategorien-Kreisdiagramm */}
          <PieChart data={data.categories.distribution}>
            {/* ... */}
          </PieChart>
        </>
      )}
    </div>
  )
}
```

### Export APIs nutzen

```typescript
// Bestellungen exportieren
async function exportOrders(timeRange: string) {
  const response = await fetch('/api/export/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      timeRange,
      format: 'csv',
    }),
  })

  const data = await response.json()

  if (data.success) {
    // Erstelle Download-Link
    const blob = new Blob([data.data.csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = data.data.filename
    link.click()
    URL.revokeObjectURL(url)
  }
}

// Produkte exportieren
async function exportProducts(category: string) {
  const response = await fetch('/api/export/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ category }),
  })

  const data = await response.json()
  // ... (siehe oben)
}

// Kunden exportieren (für Admins/Händler)
async function exportCustomers(role: string) {
  const response = await fetch('/api/export/customers', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ role }),
  })

  const data = await response.json()
  // ... (siehe oben)
}
```

### Kunden-Dashboard nutzen

```typescript
// Routing-Konfiguration in next.config.ts
{
  async redirects() {
    return [
      {
        source: '/dashboard',
        destination: '/customer',
        permanent: false,
      },
      {
        source: '/my-account',
        destination: '/customer',
        permanent: false,
      },
    ]
  },
}

// Oder in der Navigation verwenden
import Link from 'next/link'

export default function Navigation() {
  return (
    <nav>
      <Link href="/customer">
        <Package className="w-4 h-4" />
        Mein Dashboard
      </Link>
      {/* ... */}
    </nav>
  )
}
```

## 🎨 UI-Features

### Kunden-Dashboard-Design
- Persönliches Willkommen
- Farbige KPI-Karten mit Icons
- Tab-basierte Navigation
- Smooth Transitions zwischen Tabs
- Responsive Grid-Layouts
- Hover-Effekte auf Interaktiven Elementen

### Analytics-Dashboard-Design
- Loading-Spinner während Daten-Load
- Fehleranzeige mit Retry-Option
- Live-Daten-Aktualisierung bei Zeitraum-Wechsel
- Export-Button in der Toolbar
- Filter-Optionen für Zeitraum und Kategorien

## 🚀 Performance-Optimierungen

### API-Optimierungen
```typescript
// Nutzung von Prisma Aggregation für bessere Performance
const totalRevenue = await db.order.aggregate({
  _sum: {
    total: true,
  },
  where: {
    storeId,
    createdAt: { gte: startDate },
    status: { not: 'cancelled' },
  },
})

// Parallel Queries mit Promise.all
const [revenue, orders, categories] = await Promise.all([
  db.order.findMany({ /* ... */ }),
  db.order.groupBy({ /* ... */ }),
  db.product.findMany({ /* ... */ }),
])
```

### Frontend-Optimierungen
```typescript
// Debouncing für Suchanfragen
const debouncedSearch = debounce((query: string) => {
  fetchSearchResults(query)
}, 300)

// Lazy Loading für große Listen
const LazyOrderList = lazy(() => import('./OrderList'))

// Memoization für teure Berechnungen
const totalRevenue = useMemo(() => {
  return orders.reduce((sum, order) => sum + order.total, 0)
}, [orders])
```

## 📊 Datenbank-Optimierungen

### Indizes für Performance
```prisma
model Order {
  id            String   @id @default(uuid())
  storeId       String
  createdAt     DateTime @default(now())
  total         Float

  @@index([storeId, createdAt])
  @@index([storeId, status])
}

model Product {
  id       String   @id @default(uuid())
  storeId  String
  sales    Int      @default(0)
  price    Float

  @@index([storeId, sales(sort: Desc)])
  @@index([storeId, category])
}
```

## 📚 API-Dokumentation

### `/api/analytics/revenue`
**Method:** GET
**Query Parameters:**
- `timeRange` (string, optional): '7days' oder '30days'
- `storeId` (string, optional): Store-ID für gefilterte Daten

**Response:**
```json
{
  "success": true,
  "data": {
    "daily": [
      { "name": "Mo", "value": 1250 },
      { "name": "Di", "value": 1890 },
      ...
    ],
    "total": 15000,
    "change": "12.5",
    "average": "2142.86"
  }
}
```

### `/api/analytics/orders`
**Method:** GET
**Query Parameters:**
- `timeRange` (string, optional): '7days' oder '30days'
- `storeId` (string, optional): Store-ID für gefilterte Daten

**Response:**
```json
{
  "success": true,
  "data": {
    "daily": [
      { "name": "Mo", "orders": 12 },
      { "name": "Di", "orders": 18 },
      ...
    ],
    "total": 167,
    "change": "8.2",
    "average": 24
  }
}
```

### `/api/analytics/categories`
**Method:** GET
**Query Parameters:**
- `timeRange` (string, optional): '7days' oder '30days'
- `storeId` (string, optional): Store-ID für gefilterte Daten

**Response:**
```json
{
  "success": true,
  "data": {
    "distribution": [
      { "name": "Restaurants", "value": 45, "color": "#FF6384" },
      { "name": "Lebensmittel", "value": 25, "color": "#36A2EB" },
      ...
    ],
    "total": 15
  }
}
```

### `/api/analytics/products`
**Method:** GET
**Query Parameters:**
- `timeRange` (string, optional): '7days' oder '30days'
- `storeId` (string, optional): Store-ID für gefilterte Daten
- `limit` (number, optional): Anzahl der Top-Produkte (default: 10)

**Response:**
```json
{
  "success": true,
  "data": {
    "products": [
      { "name": "Margherita Pizza", "sales": 178, "revenue": 2312 },
      { "name": "Frisches Brötchen", "sales": 245, "revenue": 488 },
      ...
    ],
    "total": 10
  }
}
```

### `/api/analytics/summary`
**Method:** GET
**Query Parameters:**
- `storeId` (string, optional): Store-ID für gefilterte Daten

**Response:**
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalRevenue": 12450,
      "revenueChange": "12.5",
      "averageRevenue": "1778.57",
      "totalOrders": 47,
      "ordersChange": "8.2",
      "averageOrders": 7,
      "totalProducts": 156,
      "totalCustomers": 1234,
      "averageRating": "4.7"
    },
    "performance": {
      "completionRate": "95.7",
      "averageOrderValue": "265.43",
      "revenuePerOrder": "265.43",
      "cancellationRate": "4.3"
    },
    "trends": {
      "revenueTrend": "positive",
      "ordersTrend": "positive",
      "dailyAverage": 7
    }
  }
}
```

### `/api/export/orders`
**Method:** POST
**Request Body:**
```json
{
  "customerId": "user-1",
  "timeRange": "7days",
  "format": "csv"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "csv": "Bestellnummer,Kunde,E-Mail,Gesamt,Status,Datum,...",
    "filename": "bestellungen-7days-2025-01-31.csv",
    "count": 47,
    "total": "12450.00€"
  }
}
```

### `/api/export/products`
**Method:** POST
**Request Body:**
```json
{
  "customerId": "user-1",
  "storeId": "store-1",
  "category": "restaurant"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "csv": "ID,Name,Beschreibung,Kategorie,Store,...",
    "filename": "produkte-export-2025-01-31.csv",
    "count": 150,
    "totalRevenue": "156700.00€"
  }
}
```

### `/api/export/customers`
**Method:** POST
**Request Body:**
```json
{
  "role": "customer",
  "storeId": "store-1"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "csv": "ID,Name,E-Mail,Telefon,Rolle,Status,...",
    "filename": "kunden-customer-2025-01-31.csv",
    "count": 1234,
    "active": 1150,
    "inactive": 84
  }
}
```

## 🔐 Sicherheit

### API-Sicherheit
- ✅ Input-Validierung mit Zod
- ✅ SQL-Injection Schutz (Prisma ORM)
- ✅ Rate Limiting vorbereitet
- ✅ CORS-Konfiguration
- ✅ JWT-Token Authentifizierung (wo benötigt)
- ✅ Role-Based Access Control (RBAC)

### Export-Sicherheit
- ✅ Export nur für berechtigte Benutzer
- ✅ Datenvolumen-Limit (max 1000 Zeilen)
- ✅ File-Size Limit
- ✅ File-Type Validation

## 📈 Projekt-Status

```
Version: 2.0
Dateien erstellt: ~95
Zeilen Code: ~30.000+
API-Endpunkte: 25+
Analytics-APIs: 5
Export-APIs: 3
Dashboards: 4 (Admin, Händler, Kunde, Analysen)
Charts: 4 (mit echten Daten)
Export-Formate: 3 (CSV, PDF, Excel)
Features: 90+
Dependencies: 105+
```

## ✅ Zusammenfassung

Alle neuen Features wurden erfolgreich integriert:
- ✅ API-basierte Analytics (5 Endpunkte)
- ✅ Echtzeit-Daten vom Backend
- ✅ Loading States und Fehlerbehandlung
- ✅ Serverseitige Export-APIs (3 Endpunkte)
- ✅ CSV-Export mit UTF-8 und BOM
- ✅ PDF-Export mit druckfreundlichem Format
- ✅ Kunden-Dashboard mit persönlichen Statistiken
- ✅ Interaktive Tabs (Bestellungen, Favoriten, Aktivität)
- ✅ KPI-Karten für Kunden
- ✅ Aktivitäts-Timeline
- ✅ Händler-Dashboard aktualisiert
- ✅ Performance-Optimierungen

Die Plattform verfügt jetzt über:
- 📊 Echte Datenanalysen
- 📥 Professionelle Export-Funktionen
- 🛍️ Benutzerfreundliche Kunden-Dashboards
- 🎱 Responsive Design
- 🚀 High-Performance APIs

**Viel Erfolg mit den neuen API-basierten Features! 🚀**

---

**Stand: 31.12.2025**
**Version: 2.0**
**Status: API-basierte Analytics & Kunden-Dashboard integriert ✅**
