/**
 * Smart Shop Hub - Seed Script
 * Creates demo sellers + buyers + categories + 50 diverse products
 * Run: node seed.js
 */

require('dotenv').config()
const pool = require('./db')
const bcrypt = require('bcrypt')

const SELLER_1 = {
  email: 'seller1@smartshophub.com',
  password: 'Seller@123',
  full_name: 'Ahmed Electronics',
  phone: '01111111111',
  role: 'artist',
}

const SELLER_2 = {
  email: 'seller2@smartshophub.com',
  password: 'Seller@123',
  full_name: 'Sara Fashion Store',
  phone: '01222222222',
  role: 'artist',
}

const SELLER_3 = {
  email: 'seller3@smartshophub.com',
  password: 'Seller@123',
  full_name: 'Omar Home & Living',
  phone: '01333333333',
  role: 'artist',
}

const BUYER = {
  email: 'buyer@smartshophub.com',
  password: 'Buyer@123',
  full_name: 'Mohamed Ali',
  phone: '01444444444',
  role: 'customer',
}

const CATEGORIES = [
  'Electronics',
  'Fashion & Clothing',
  'Home & Garden',
  'Sports & Fitness',
  'Books & Education',
  'Beauty & Health',
  'Toys & Games',
  'Food & Beverages',
  'Automotive',
  'Office Supplies',
]

const PRODUCTS = (s1, s2, s3, categories) => [
  // ── Electronics (12 products) ──────────────────────────────────────────
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Wireless Bluetooth Headphones',
    description: 'Premium over-ear headphones with active noise cancellation. 30-hour battery life, foldable design. Compatible with all Bluetooth devices.',
    price: 1200,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Mechanical Gaming Keyboard',
    description: 'RGB mechanical keyboard with tactile switches. 104 keys, anti-ghosting, aluminum frame. Perfect for gaming and typing.',
    price: 650,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Smart Watch Fitness Tracker',
    description: 'Track your heart rate, steps, sleep, and more. 7-day battery, waterproof, supports WhatsApp & call notifications.',
    price: 850,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Portable Bluetooth Speaker',
    description: 'Waterproof compact speaker with 360° sound. 12-hour playtime, built-in microphone for calls. Ideal for outdoor use.',
    price: 480,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'USB-C Fast Charger 65W',
    description: 'GaN technology 65W fast charger with 3 ports (USB-C + 2x USB-A). Charges laptop, tablet and phone simultaneously.',
    price: 220,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1563213126-a4273aed2016?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Laptop Stand Adjustable',
    description: 'Ergonomic aluminium laptop stand. Height adjustable, foldable and portable. Fits MacBook and all 11-17 inch laptops.',
    price: 195,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Wireless Mouse Ergonomic',
    description: 'Silent ergonomic wireless mouse. 2.4GHz connection, 2400 DPI, 18-month battery life. USB nano receiver included.',
    price: 175,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Power Bank 20000mAh',
    description: 'High capacity slim power bank with dual USB-A and USB-C ports. Fast charge 22.5W. Digital battery indicator.',
    price: 350,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Webcam 1080p HD',
    description: 'Full HD 1080p webcam with built-in noise-cancelling microphone. Plug and play. Perfect for video calls and streaming.',
    price: 290,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Smart LED Bulb Set (4 Pack)',
    description: 'WiFi smart LED bulbs compatible with Alexa and Google Home. 16 million colors, dimmable, app controlled. E27 socket.',
    price: 280,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Digital Photo Frame 10 inch',
    description: '10-inch IPS display digital photo frame with WiFi. Share photos from anywhere via app. Auto-rotate, motion sensor.',
    price: 520,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Electronics'],
    title: 'Noise Cancelling Earbuds',
    description: 'True wireless earbuds with active noise cancellation. 8-hour playback + 24h charging case. IPX4 water resistant.',
    price: 740,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=70'],
  },
  // ── Fashion & Clothing (8 products) ────────────────────────────────────
  {
    seller_id: s2,
    category_id: categories['Fashion & Clothing'],
    title: 'Men\'s Classic Oxford Shirt',
    description: 'Premium 100% cotton oxford shirt. Available in S/M/L/XL. Machine washable. Perfect for office and casual wear.',
    price: 320,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Fashion & Clothing'],
    title: 'Women\'s Floral Summer Dress',
    description: 'Lightweight floral maxi dress. Breathable fabric, perfect for summer. Available in sizes S-XL. Multiple patterns.',
    price: 280,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Fashion & Clothing'],
    title: 'Unisex Hooded Sweatshirt',
    description: 'Comfortable cotton blend hoodie. Kangaroo pocket, adjustable drawstring. Available in 6 colors, sizes XS-3XL.',
    price: 240,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Fashion & Clothing'],
    title: 'Leather Bifold Wallet',
    description: 'Genuine leather slim wallet. 8 card slots, ID window, cash pocket. RFID blocking technology. Gift box included.',
    price: 195,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Fashion & Clothing'],
    title: 'Sports Running Shoes',
    description: 'Lightweight mesh running shoes with cushioned sole. Breathable, anti-slip. Available in sizes 38-46. Multiple colors.',
    price: 420,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Fashion & Clothing'],
    title: 'Women\'s Handbag Tote',
    description: 'Spacious leather-look tote bag. Interior zip pocket, magnetic closure, detachable strap. Perfect for work or daily use.',
    price: 350,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Fashion & Clothing'],
    title: 'Men\'s Slim Chino Pants',
    description: 'Stretch slim-fit chino trousers. Wrinkle resistant, 4-way stretch. Perfect for casual and semi-formal occasions.',
    price: 295,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Fashion & Clothing'],
    title: 'Classic Aviator Sunglasses',
    description: 'UV400 protection polarized lenses. Metal frame, lightweight. Classic aviator style for men and women.',
    price: 150,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=70'],
  },
  // ── Home & Garden (8 products) ──────────────────────────────────────────
  {
    seller_id: s3,
    category_id: categories['Home & Garden'],
    title: 'Non-Stick Cookware Set (5 Piece)',
    description: 'Premium granite non-stick cookware set. Includes frying pan, saucepan, casserole and lids. Induction compatible.',
    price: 580,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1584990347449-a2d4c2c19559?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Home & Garden'],
    title: 'Decorative Throw Pillow Set',
    description: 'Set of 4 decorative cushion covers. 45x45cm, premium velvet fabric. Zipper closure, machine washable. Modern designs.',
    price: 175,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Home & Garden'],
    title: 'Indoor Plant Pot Set (3 Pack)',
    description: 'Ceramic plant pots in 3 sizes with drainage holes. Matte finish. Perfect for succulents, herbs, and small plants.',
    price: 130,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Home & Garden'],
    title: 'Bamboo Bathroom Organizer',
    description: 'Natural bamboo bathroom shelf with 3 tiers. Waterproof, holds toiletries, towels and accessories. Easy to assemble.',
    price: 210,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Home & Garden'],
    title: 'Scented Soy Wax Candle Set',
    description: 'Set of 3 hand-poured soy wax candles. Lavender, vanilla, and oud scents. 40-hour burn time each. Gift box included.',
    price: 165,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1602523961358-f9f03dd557db?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Home & Garden'],
    title: 'Blackout Curtains (1 Pair)',
    description: 'Thermal insulated blackout curtains. 100% light blocking. Machine washable, rod pocket style. Various sizes available.',
    price: 320,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Home & Garden'],
    title: 'Garden Hose 30m Expandable',
    description: 'Lightweight expandable garden hose. Expands to 30m when in use. Kink-free, 8-function spray nozzle included.',
    price: 195,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Home & Garden'],
    title: 'Kitchen Knife Set (6 Piece)',
    description: 'Professional stainless steel knife set. Ergonomic handles, ultra-sharp blades. Includes chef, bread, paring, utility knives + block.',
    price: 380,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=400&q=70'],
  },
  // ── Sports & Fitness (5 products) ──────────────────────────────────────
  {
    seller_id: s1,
    category_id: categories['Sports & Fitness'],
    title: 'Resistance Bands Set (5 Pack)',
    description: 'Premium latex resistance bands in 5 resistance levels. Perfect for home workouts, stretching, and rehabilitation.',
    price: 95,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Sports & Fitness'],
    title: 'Adjustable Dumbbell 10kg',
    description: 'Space-saving adjustable dumbbell set. Quick weight adjustment from 2-10kg. Non-slip grip, easy storage.',
    price: 450,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Sports & Fitness'],
    title: 'Yoga Mat Premium 6mm',
    description: 'Eco-friendly non-slip yoga mat. 183x61cm, 6mm thickness. Includes carrying strap. Perfect for yoga, pilates, and stretching.',
    price: 185,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1601925228565-8a56b39a3c4f?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Sports & Fitness'],
    title: 'Sports Water Bottle 1L',
    description: 'BPA-free stainless steel insulated bottle. Keeps drinks cold 24h / hot 12h. Leak-proof lid, wide mouth for easy cleaning.',
    price: 125,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Sports & Fitness'],
    title: 'Jump Rope Speed Cable',
    description: 'Professional speed jump rope with ball bearings. Adjustable length, foam handles. Great for cardio and boxing training.',
    price: 75,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1601422407692-ad47f0d76014?auto=format&fit=crop&w=400&q=70'],
  },
  // ── Beauty & Health (5 products) ───────────────────────────────────────
  {
    seller_id: s2,
    category_id: categories['Beauty & Health'],
    title: 'Facial Skincare Kit',
    description: 'Complete 5-piece skincare set: cleanser, toner, serum, moisturizer, and SPF 50 sunscreen. For all skin types.',
    price: 380,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Beauty & Health'],
    title: 'Electric Toothbrush Sonic',
    description: 'Rechargeable sonic toothbrush with 4 cleaning modes. 2-minute timer, 3 replacement heads included. IPX7 waterproof.',
    price: 290,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1559591465-5e7fb9d4ff3c?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Beauty & Health'],
    title: 'Hair Dryer Professional 2200W',
    description: 'Salon-grade ionic hair dryer. 2200W, 3 heat settings, 2 speed settings, cool shot button. Diffuser and concentrator included.',
    price: 420,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Beauty & Health'],
    title: 'Argan Oil Hair Treatment',
    description: 'Pure Moroccan argan oil hair serum. Repairs damage, reduces frizz, adds shine. 100ml, suitable for all hair types.',
    price: 130,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Beauty & Health'],
    title: 'Digital Blood Pressure Monitor',
    description: 'Automatic upper arm blood pressure monitor. Irregular heartbeat detection, 60 memory slots, large LCD display.',
    price: 260,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&w=400&q=70'],
  },
  // ── Books & Education (4 products) ─────────────────────────────────────
  {
    seller_id: s3,
    category_id: categories['Books & Education'],
    title: 'Learn Python Programming (Arabic)',
    description: 'Comprehensive Python programming book in Arabic. Covers basics to advanced topics. 350 pages with exercises. Perfect for beginners.',
    price: 85,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Books & Education'],
    title: 'English Language Flashcards (500)',
    description: '500 English vocabulary flashcards with Arabic translation. Organized by topic. Ideal for school, university, and IELTS prep.',
    price: 65,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Books & Education'],
    title: 'Scientific Calculator Casio',
    description: 'Casio FX-991EX scientific calculator. 552 functions, natural display, statistical analysis. Approved for all Egyptian exams.',
    price: 140,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Books & Education'],
    title: 'Drawing & Sketching Kit',
    description: 'Professional 36-piece drawing kit. Graphite pencils HB-9B, charcoal, blending stumps, sketchbook included. For all levels.',
    price: 155,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=400&q=70'],
  },
  // ── Toys & Games (3 products) ──────────────────────────────────────────
  {
    seller_id: s3,
    category_id: categories['Toys & Games'],
    title: 'LEGO Classic Creative Bricks',
    description: 'LEGO Classic set with 484 pieces in multiple colors. Encourages creativity and imagination. Suitable for ages 4+.',
    price: 220,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Toys & Games'],
    title: 'Remote Control Racing Car',
    description: '1:16 scale RC car with 2.4GHz controller. 30km/h speed, rechargeable battery. Works on all surfaces. Ages 6+.',
    price: 310,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Toys & Games'],
    title: 'Board Game Family Bundle',
    description: 'Classic family board game pack: Monopoly, Scrabble, Clue, and Chess. Perfect for family game nights. All ages welcome.',
    price: 290,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=400&q=70'],
  },
  // ── Food & Beverages (3 products) ──────────────────────────────────────
  {
    seller_id: s3,
    category_id: categories['Food & Beverages'],
    title: 'Organic Green Tea Collection',
    description: 'Premium organic green tea assortment. 60 bags, 6 flavors including mint, jasmine, ginger. No artificial additives.',
    price: 95,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s3,
    category_id: categories['Food & Beverages'],
    title: 'Artisan Coffee Beans 500g',
    description: 'Single-origin Arabica coffee beans. Medium roast, fruity notes. Freshly roasted and sealed. Includes a free grind service.',
    price: 145,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s2,
    category_id: categories['Food & Beverages'],
    title: 'Mixed Nut Gift Box 500g',
    description: 'Premium selection of roasted almonds, cashews, pistachios, and walnuts. Unsalted, no preservatives. Elegant gift box.',
    price: 180,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=400&q=70'],
  },
  // ── Automotive (2 products) ────────────────────────────────────────────
  {
    seller_id: s1,
    category_id: categories['Automotive'],
    title: 'Car Dash Camera 4K',
    description: '4K ultra HD dash cam with night vision, wide angle lens, loop recording, G-sensor. Parking mode included.',
    price: 420,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Automotive'],
    title: 'Car Phone Holder Wireless Charging',
    description: 'Magnetic wireless car phone holder with 15W fast charge. Fits all vents. Auto-clamp, 360° rotation.',
    price: 195,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=400&q=70'],
  },
  // ── Office Supplies (2 products) ───────────────────────────────────────
  {
    seller_id: s1,
    category_id: categories['Office Supplies'],
    title: 'Ergonomic Office Chair',
    description: 'Adjustable mesh office chair with lumbar support, armrests, and headrest. Ideal for long work sessions. Max 120kg load.',
    price: 1850,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=400&q=70'],
  },
  {
    seller_id: s1,
    category_id: categories['Office Supplies'],
    title: 'Desk Organizer Set',
    description: 'Bamboo desk organizer with pen holder, phone stand, document tray, and sticky note holder. Keeps your workspace tidy.',
    price: 120,
    status: 'active',
    images: ['https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=400&q=70'],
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
    'INSERT INTO users (email, password_hash, full_name, phone, role) VALUES (?, ?, ?, ?, ?)',
    [user.email, hash, user.full_name, user.phone, user.role]
  )
  console.log(`  ✓ Created user: ${user.email}`)
  return res.insertId
}

async function clearData() {
  console.log('🗑️   Clearing existing product data...\n')
  try {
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
  console.log('\n🛒  Smart Shop Hub - Seeding 50 Products...\n')

  await clearData()

  console.log('\n👤  Users:')
  const seller1Id = await upsertUser(SELLER_1)
  const seller2Id = await upsertUser(SELLER_2)
  const seller3Id = await upsertUser(SELLER_3)
  await upsertUser(BUYER)

  console.log('\n🏷️   Categories:')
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

  console.log('\n📦  Products:')
  let count = 0
  for (const p of PRODUCTS(seller1Id, seller2Id, seller3Id, catMap)) {
    const [existing] = await pool.query(
      'SELECT id FROM products WHERE title = ? AND seller_id = ?',
      [p.title, p.seller_id]
    )
    if (existing.length > 0) {
      console.log(`  ✓ Exists: ${p.title}`)
      count++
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
    count++
    console.log(`  ✓ [${count}/50] ${p.title}`)
  }

  console.log('\n\n✅  Seed Complete!\n')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('  🔑  CREDENTIALS')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log(`  Seller 1   →  ${SELLER_1.email}  /  ${SELLER_1.password}`)
  console.log(`  Seller 2   →  ${SELLER_2.email}  /  ${SELLER_2.password}`)
  console.log(`  Seller 3   →  ${SELLER_3.email}  /  ${SELLER_3.password}`)
  console.log(`  Buyer      →  ${BUYER.email}  /  ${BUYER.password}`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')
  console.log('  Browse products → http://localhost:5173/products')
  console.log('  Seller dashboard → http://localhost:5173/dashboard\n')

  process.exit(0)
}

main().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
