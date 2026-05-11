/**
 * YADAWY Art Marketplace Seed
 * Creates demo art workers + buyers + art categories + artworks
 * Run: node seed.js
 */

require('dotenv').config()
const pool = require('./db')
const bcrypt = require('bcrypt')

const ADMIN = {
  email: 'admin@yadawy.com',
  password: 'Admin@123',
  full_name: 'YADAWY Admin',
  phone: '01000000000',
}

const DEMO_ART_WORKER = {
  email: 'artworker@yadawy.com',
  password: 'ArtWorker@123',
  full_name: 'Amira Hassan - Art Worker',
  phone: '01111111111',
}

const CATEGORIES = [
  'Paintings',
  'Digital Art',
  'Sculpture',
  'Photography',
  'Crafts',
  'Jewelry',
  'Mixed Media',
  'Prints',
]

const PRODUCTS = (sellerId, categories) => [
  {
    seller_id: sellerId,
    category_id: categories['Paintings'],
    title: 'Abstract Sunset - Oil Painting',
    description: 'Original oil painting on canvas. Vibrant colors capturing the beauty of sunset. Size: 60x80cm. Signed by the artist.',
    price: 8500,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: sellerId,
    category_id: categories['Digital Art'],
    title: 'Ethereal Dreams - Digital Illustration',
    description: 'High-resolution digital art print. Fantasy-inspired illustration with dreamy aesthetics. Available in various sizes.',
    price: 1200,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1578926078328-123456789012?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: sellerId,
    category_id: categories['Sculpture'],
    title: 'Marble Torso - Modern Sculpture',
    description: 'Hand-carved marble sculpture. Contemporary abstract form. Height: 45cm. A unique piece for collectors.',
    price: 12000,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1578926078327-123456789012?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: sellerId,
    category_id: categories['Photography'],
    title: 'Urban Street Life - Fine Art Photography',
    description: 'Stunning black and white photography capturing urban life. Limited edition print. Museum quality paper.',
    price: 2500,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1571324097625-6d4fa97a3f78?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: sellerId,
    category_id: categories['Crafts'],
    title: 'Hand-Woven Textile Art',
    description: 'Traditional hand-woven tapestry using natural dyes. Colors: earthy tones. Size: 120x150cm. Fair trade.',
    price: 3200,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1578926078326-123456789012?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: sellerId,
    category_id: categories['Jewelry'],
    title: 'Artisan Silver Necklace',
    description: 'Handcrafted sterling silver necklace with semi-precious stones. Unique design. Certificate of authenticity included.',
    price: 1800,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: sellerId,
    category_id: categories['Mixed Media'],
    title: 'Collage Canvas - Mixed Techniques',
    description: 'Mixed media artwork combining painting, collage, and texture. Expressive and contemporary. Framed and ready to hang.',
    price: 5500,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1578926078325-123456789012?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: sellerId,
    category_id: categories['Prints'],
    title: 'Limited Edition Art Prints - Set of 3',
    description: 'Set of 3 limited edition prints (100/500 each). Professionally printed on premium paper. Perfect for gallery walls.',
    price: 1500,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1578926078324-123456789012?auto=format&fit=crop&w=400&q=70'],
  },
]

async function upsertUser(user) {
  const hash = await bcrypt.hash(user.password, 10)
  const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [user.email])
  if (existing.length > 0) {
    console.log(`  ✓ User already exists: ${user.email}`)
    return existing[0].id
  }
  const [res] = await pool.query(
    'INSERT INTO users (email, password_hash, full_name, phone) VALUES (?, ?, ?, ?)',
    [user.email, hash, user.full_name, user.phone]
  )
  console.log(`  ✓ Created user: ${user.email}`)
  return res.insertId
}

async function clearData() {
  console.log('🗑️   Clearing existing data...\n')
  try {
    // Delete in order of foreign key dependencies
    await pool.query('DELETE FROM images')
    console.log('  ✓ Cleared product images')

    await pool.query('DELETE FROM favorites')
    console.log('  ✓ Cleared favorites')

    await pool.query('DELETE FROM products')
    console.log('  ✓ Cleared products')

    await pool.query('DELETE FROM categories')
    console.log('  ✓ Cleared categories')
  } catch (err) {
    console.error('Warning: Could not clear some data:', err.message)
  }
}

async function main() {
  console.log('\n🎨  YADAWY Art Marketplace - Seeding Demo Data...\n')

  // Clear old data first
  await clearData()

  // Users
  console.log('\n👤  Users:')
  const adminId = await upsertUser(ADMIN)
  const artWorkerId = await upsertUser(DEMO_ART_WORKER)

  // Categories
  console.log('\n🎭  Art Categories:')
  const catMap = {}
  for (const name of CATEGORIES) {
    const [existing] = await pool.query('SELECT id FROM categories WHERE name = ?', [name])
    if (existing.length > 0) {
      catMap[name] = existing[0].id
      console.log(`  ✓ Exists: ${name}`)
    } else {
      const [res] = await pool.query('INSERT INTO categories (name) VALUES (?)', [name])
      catMap[name] = res.insertId
      console.log(`  ✓ Created: ${name}`)
    }
  }

  // Artworks (by demo art worker)
  console.log('\n🖼️   Artworks:')
  for (const p of PRODUCTS(artWorkerId, catMap)) {
    const [existing] = await pool.query(
      'SELECT id FROM products WHERE title = ? AND seller_id = ?',
      [p.title, p.seller_id]
    )
    if (existing.length > 0) {
      console.log(`  ✓ Exists: ${p.title}`)
      continue
    }
    const [res] = await pool.query(
      'INSERT INTO products (seller_id, category_id, title, description, price, status) VALUES (?, ?, ?, ?, ?, ?)',
      [p.seller_id, p.category_id, p.title, p.description, p.price, p.status]
    )
    if (p.images?.length > 0) {
      for (let i = 0; i < p.images.length; i++) {
        await pool.query(
          'INSERT INTO images (product_id, image_url, sort_order) VALUES (?, ?, ?)',
          [res.insertId, p.images[i], i]
        )
      }
    }
    console.log(`  ✓ Created: ${p.title}`)
  }

  console.log('\n\n✅  Seed Complete!\n')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('  🔑  CREDENTIALS')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log(`  Admin      →  ${ADMIN.email}  /  ${ADMIN.password}`)
  console.log(`  Art Worker →  ${DEMO_ART_WORKER.email}  /  ${DEMO_ART_WORKER.password}`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')
  console.log('  Admin dashboard    → http://localhost:5173/admin')
  console.log('  Browse artworks    → http://localhost:5173/products')
  console.log('  (Log in as admin first for dashboard)\n')

  process.exit(0)
}

main().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
