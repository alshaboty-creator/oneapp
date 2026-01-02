import { db } from './src/lib/db'
import bcrypt from 'bcryptjs'

async function main() {
  console.log('Seeding database...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const admin = await db.user.upsert({
    where: { email: 'admin@oneapp.de' },
    update: {},
    create: {
      email: 'admin@oneapp.de',
      fullName: 'Admin User',
      passwordHash: hashedPassword,
      role: 'admin',
      isActive: true,
    },
  })

  console.log('Created admin user:', admin.email)

  // Create merchant user
  const merchantPassword = await bcrypt.hash('merchant123', 10)
  const merchant = await db.user.upsert({
    where: { email: 'merchant@oneapp.de' },
    update: {},
    create: {
      email: 'merchant@oneapp.de',
      fullName: 'Hans Müller',
      phone: '+49 30 1234567',
      passwordHash: merchantPassword,
      role: 'merchant',
      isActive: true,
    },
  })

  console.log('Created merchant user:', merchant.email)

  // Create customer user
  const customerPassword = await bcrypt.hash('customer123', 10)
  const customer = await db.user.upsert({
    where: { email: 'customer@oneapp.de' },
    update: {},
    create: {
      email: 'customer@oneapp.de',
      fullName: 'Anna Schmidt',
      phone: '+49 30 7654321',
      passwordHash: customerPassword,
      role: 'customer',
      isActive: true,
    },
  })

  console.log('Created customer user:', customer.email)

  // Create stores
  const store1 = await db.store.upsert({
    where: { slug: 'baeckerei-schmidt' },
    update: {},
    create: {
      ownerId: merchant.id,
      name: 'Bäckerei Schmidt',
      slug: 'baeckerei-schmidt',
      description: 'Frische Backwaren und feine Patisserie seit 1985',
      logoUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
      coverUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800',
      category: 'grocery',
      latitude: 52.5200,
      longitude: 13.4050,
      address: 'Alexanderplatz 1, 10178 Berlin',
      city: 'Berlin',
      phone: '+49 30 1234567',
      whatsapp: '+49 30 1234567',
      email: 'info@baeckerei-schmidt.de',
      isActive: true,
      isVerified: true,
      isOpen: true,
      minimumOrder: 15,
      deliveryFee: 2.99,
      deliveryRadius: 5,
      estimatedDeliveryTime: 25,
      businessHours: JSON.stringify({
        monday: { open: '06:00', close: '20:00' },
        tuesday: { open: '06:00', close: '20:00' },
        wednesday: { open: '06:00', close: '20:00' },
        thursday: { open: '06:00', close: '20:00' },
        friday: { open: '06:00', close: '20:00' },
        saturday: { open: '07:00', close: '18:00' },
        sunday: { open: '08:00', close: '14:00' },
      }),
      subscriptionPlan: 'standard',
      averageRating: 4.8,
      totalReviews: 234,
      totalOrders: 1500,
      totalSales: 45000,
    },
  })

  const store2 = await db.store.upsert({
    where: { slug: 'pizzeria-napoli' },
    update: {},
    create: {
      ownerId: merchant.id,
      name: 'Pizzeria Napoli',
      slug: 'pizzeria-napoli',
      description: 'Authentische italienische Pizzen und Pasta',
      logoUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400',
      coverUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800',
      category: 'restaurant',
      latitude: 52.5200,
      longitude: 13.4050,
      address: 'Friedrichstraße 100, 10117 Berlin',
      city: 'Berlin',
      phone: '+49 30 2345678',
      whatsapp: '+49 30 2345678',
      email: 'info@pizzeria-napoli.de',
      isActive: true,
      isVerified: true,
      isOpen: true,
      minimumOrder: 20,
      deliveryFee: 0,
      deliveryRadius: 5,
      estimatedDeliveryTime: 35,
      businessHours: JSON.stringify({
        monday: { open: '11:00', close: '23:00' },
        tuesday: { open: '11:00', close: '23:00' },
        wednesday: { open: '11:00', close: '23:00' },
        thursday: { open: '11:00', close: '23:00' },
        friday: { open: '11:00', close: '00:00' },
        saturday: { open: '12:00', close: '00:00' },
        sunday: { open: '12:00', close: '22:00' },
      }),
      subscriptionPlan: 'premium',
      averageRating: 4.6,
      totalReviews: 567,
      totalOrders: 3000,
      totalSales: 90000,
    },
  })

  const store3 = await db.store.upsert({
    where: { slug: 'tech-store-berlin' },
    update: {},
    create: {
      ownerId: merchant.id,
      name: 'Tech Store Berlin',
      slug: 'tech-store-berlin',
      description: 'Die neuesten Smartphones, Tablets und Zubehör',
      logoUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
      coverUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800',
      category: 'electronics',
      latitude: 52.5200,
      longitude: 13.4050,
      address: 'Potsdamer Platz 1, 10785 Berlin',
      city: 'Berlin',
      phone: '+49 30 3456789',
      email: 'info@tech-store.de',
      isActive: true,
      isVerified: true,
      isOpen: true,
      minimumOrder: 50,
      deliveryFee: 4.99,
      deliveryRadius: 10,
      estimatedDeliveryTime: 45,
      businessHours: JSON.stringify({
        monday: { open: '10:00', close: '20:00' },
        tuesday: { open: '10:00', close: '20:00' },
        wednesday: { open: '10:00', close: '20:00' },
        thursday: { open: '10:00', close: '20:00' },
        friday: { open: '10:00', close: '21:00' },
        saturday: { open: '10:00', close: '18:00' },
        sunday: { closed: true },
      }),
      subscriptionPlan: 'standard',
      averageRating: 4.5,
      totalReviews: 189,
      totalOrders: 500,
      totalSales: 350000,
    },
  })

  const store4 = await db.store.upsert({
    where: { slug: 'fashion-haus' },
    update: {},
    create: {
      ownerId: merchant.id,
      name: 'Fashion Haus',
      slug: 'fashion-haus',
      description: 'Moderne Kleidung und Accessoires für jeden Anlass',
      logoUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
      coverUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
      category: 'fashion',
      latitude: 52.5200,
      longitude: 13.4050,
      address: 'Kurfürstendamm 50, 10707 Berlin',
      city: 'Berlin',
      phone: '+49 30 4567890',
      email: 'info@fashion-haus.de',
      isActive: true,
      isVerified: true,
      isOpen: true,
      minimumOrder: 30,
      deliveryFee: 3.99,
      deliveryRadius: 5,
      estimatedDeliveryTime: 30,
      businessHours: JSON.stringify({
        monday: { open: '09:00', close: '20:00' },
        tuesday: { open: '09:00', close: '20:00' },
        wednesday: { open: '09:00', close: '20:00' },
        thursday: { open: '09:00', close: '20:00' },
        friday: { open: '09:00', close: '21:00' },
        saturday: { open: '10:00', close: '18:00' },
        sunday: { closed: true },
      }),
      subscriptionPlan: 'premium',
      averageRating: 4.7,
      totalReviews: 345,
      totalOrders: 1200,
      totalSales: 60000,
    },
  })

  console.log('Created stores:', [store1.name, store2.name, store3.name, store4.name])

  // Create products for store 1
  const products1 = [
    {
      storeId: store1.id,
      name: 'Frisches Brötchen',
      slug: 'frisches-broetchen',
      description: 'Knuspriges, frisch gebackenes Brötchen',
      price: 1.99,
      oldPrice: 2.49,
      stockQuantity: 100,
      category: 'grocery',
      subcategory: 'brot',
      tags: 'frisch,brot,gebäck',
      mainImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
      images: JSON.stringify(['https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400']),
      isActive: true,
      isFeatured: true,
      status: 'available',
      averageRating: 4.5,
      totalReviews: 45,
      sales: 200,
    },
    {
      storeId: store1.id,
      name: 'Croissant',
      slug: 'croissant',
      description: 'Butteriges französisches Croissant',
      price: 2.49,
      stockQuantity: 50,
      category: 'grocery',
      subcategory: 'gebäck',
      tags: 'französisch,croissant,gebäck',
      mainImage: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
      images: JSON.stringify(['https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400']),
      isActive: true,
      isFeatured: false,
      status: 'available',
      averageRating: 4.7,
      totalReviews: 32,
      sales: 150,
    },
  ]

  for (const product of products1) {
    await db.product.upsert({
      where: { id: `${product.storeId}-${product.slug}` },
      update: {},
      create: { ...product, id: `${product.storeId}-${product.slug}` },
    })
  }

  // Create products for store 2
  const products2 = [
    {
      storeId: store2.id,
      name: 'Margherita Pizza',
      slug: 'margherita-pizza',
      description: 'Klassische italienische Margherita Pizza mit Mozzarella und Tomaten',
      price: 12.99,
      stockQuantity: 30,
      category: 'restaurant',
      subcategory: 'pizza',
      tags: 'pizza,italienisch,margherita',
      mainImage: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400',
      images: JSON.stringify(['https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400']),
      isActive: true,
      isFeatured: true,
      status: 'available',
      averageRating: 4.8,
      totalReviews: 89,
      sales: 500,
    },
    {
      storeId: store2.id,
      name: 'Spaghetti Carbonara',
      slug: 'spaghetti-carbonara',
      description: 'Authentische Pasta Carbonara mit Speck und Ei',
      price: 14.99,
      stockQuantity: 25,
      category: 'restaurant',
      subcategory: 'pasta',
      tags: 'pasta,carbonara,italienisch',
      mainImage: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
      images: JSON.stringify(['https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400']),
      isActive: true,
      isFeatured: false,
      status: 'available',
      averageRating: 4.6,
      totalReviews: 56,
      sales: 350,
    },
  ]

  for (const product of products2) {
    await db.product.upsert({
      where: { id: `${product.storeId}-${product.slug}` },
      update: {},
      create: { ...product, id: `${product.storeId}-${product.slug}` },
    })
  }

  // Create products for store 3
  const products3 = [
    {
      storeId: store3.id,
      name: 'Smartphone Pro',
      slug: 'smartphone-pro',
      description: 'Leistungsstarkes Smartphone mit 5G Unterstützung',
      price: 699,
      oldPrice: 799,
      stockQuantity: 20,
      category: 'electronics',
      subcategory: 'smartphones',
      tags: 'smartphone,5g,tech',
      mainImage: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      images: JSON.stringify(['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400']),
      isActive: true,
      isFeatured: true,
      status: 'available',
      averageRating: 4.6,
      totalReviews: 67,
      sales: 150,
    },
    {
      storeId: store3.id,
      name: 'Wireless Earbuds',
      slug: 'wireless-earbuds',
      description: 'Kabellose Kopfhörer mit ANC',
      price: 149.99,
      stockQuantity: 50,
      category: 'electronics',
      subcategory: 'audio',
      tags: 'kopfhörer,bluetooth,audio',
      mainImage: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
      images: JSON.stringify(['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400']),
      isActive: true,
      isFeatured: false,
      status: 'available',
      averageRating: 4.5,
      totalReviews: 43,
      sales: 200,
    },
  ]

  for (const product of products3) {
    await db.product.upsert({
      where: { id: `${product.storeId}-${product.slug}` },
      update: {},
      create: { ...product, id: `${product.storeId}-${product.slug}` },
    })
  }

  // Create products for store 4
  const products4 = [
    {
      storeId: store4.id,
      name: 'Sommerkleid Blau',
      slug: 'sommerkleid-blau',
      description: 'Elegantes Sommerkleid in Blau',
      price: 49.99,
      oldPrice: 69.99,
      stockQuantity: 15,
      category: 'fashion',
      subcategory: 'kleider',
      tags: 'kleid,sommer,blau',
      mainImage: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400',
      images: JSON.stringify(['https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400']),
      isActive: true,
      isFeatured: true,
      status: 'available',
      averageRating: 4.4,
      totalReviews: 28,
      sales: 80,
    },
    {
      storeId: store4.id,
      name: 'Lederjacke',
      slug: 'lederjacke',
      description: 'Moderne Lederjacke für Herren und Damen',
      price: 199.99,
      stockQuantity: 10,
      category: 'fashion',
      subcategory: 'jacken',
      tags: 'jacke,leder,herbst',
      mainImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
      images: JSON.stringify(['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400']),
      isActive: true,
      isFeatured: false,
      status: 'available',
      averageRating: 4.7,
      totalReviews: 35,
      sales: 120,
    },
  ]

  for (const product of products4) {
    await db.product.upsert({
      where: { id: `${product.storeId}-${product.slug}` },
      update: {},
      create: { ...product, id: `${product.storeId}-${product.slug}` },
    })
  }

  console.log('Created products for all stores')

  // Create some reviews
  const reviews = [
    {
      storeId: store1.id,
      userId: customer.id,
      rating: 5,
      comment: 'Beste Bäckerei in Berlin! Frische Brötchen und super Service.',
      isVerifiedPurchase: true,
    },
    {
      storeId: store2.id,
      userId: customer.id,
      rating: 4,
      comment: 'Pizza war lecker, aber Lieferung dauerte etwas länger als angegeben.',
      isVerifiedPurchase: true,
    },
    {
      productId: `${store3.id}-smartphone-pro`,
      userId: customer.id,
      rating: 5,
      comment: 'Tolles Smartphone, schnelle Lieferung!',
      isVerifiedPurchase: true,
    },
    {
      productId: `${store4.id}-sommerkleid-blau`,
      userId: customer.id,
      rating: 4,
      comment: 'Kleid sitzt perfekt und sieht toll aus.',
      isVerifiedPurchase: true,
    },
  ]

  for (const review of reviews) {
    await db.review.upsert({
      where: { id: `${review.userId}-${review.storeId || review.productId}` },
      update: {},
      create: { ...review, id: `${review.userId}-${review.storeId || review.productId}` },
    })
  }

  console.log('Created reviews')

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
