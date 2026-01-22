
import React from 'react';
import { Product } from './types';

export const CATEGORIES = [
  'All',
  'Electronics',
  'Fashion',
  'Home & Kitchen',
  'Beauty',
  'Books',
  'Toys & Games',
  'Sports',
  'Home Made'
];

export const INITIAL_PRODUCTS: Product[] = [
  // --- ELECTRONICS ---
  { id: 'e1', name: 'Nebula Pro Wireless Headphones', description: 'Noise-cancelling high-fidelity audio with 40-hour battery life.', price: 24999, discountPrice: 19999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', rating: 4.8, reviewsCount: 1250, sellerId: 'admin', stock: 50 },
  { id: 'e2', name: 'Titan Pro Gaming Laptop', description: 'RTX 4080, 32GB RAM, 240Hz display.', price: 185000, category: 'Electronics', image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80', rating: 4.9, reviewsCount: 120, sellerId: 'admin', stock: 8 },
  { id: 'e3', name: 'Pixel Perfect Mirrorless Camera', description: 'Full-frame sensor with 8K video.', price: 210000, discountPrice: 189000, category: 'Electronics', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80', rating: 4.8, reviewsCount: 340, sellerId: 'admin', stock: 12 },
  { id: 'e4', name: 'Zenith OLED Smart TV 65"', description: '4K OLED display with AI-powered upscaling.', price: 149999, discountPrice: 124999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80', rating: 4.7, reviewsCount: 890, sellerId: 'admin', stock: 15 },
  { id: 'e6', name: 'Acoustic Soul Bluetooth Speaker', description: 'Waterproof portable speaker with 360-degree sound.', price: 5999, discountPrice: 3999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800&q=80', rating: 4.5, reviewsCount: 450, sellerId: 'admin', stock: 120 },
  { id: 'e7', name: 'HyperLink WiFi 6 Router', description: 'Ultra-fast internet coverage for large homes.', price: 12999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80', rating: 4.4, reviewsCount: 130, sellerId: 'admin', stock: 40 },
  { id: 'e8', name: 'Solaris Power Bank 20000mAh', description: 'High-speed charging with dual USB ports.', price: 2499, discountPrice: 1999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80', rating: 4.3, reviewsCount: 3400, sellerId: 'admin', stock: 500 },
  { id: 'e9', name: 'Vision VR Headset Pro', description: 'Immersive virtual reality with integrated audio.', price: 45000, category: 'Electronics', image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80', rating: 4.7, reviewsCount: 210, sellerId: 'admin', stock: 25 },
  { id: 'e10', name: 'Silencio Mechanical Keyboard', description: 'RGB backlit keys with silent switches.', price: 8500, category: 'Electronics', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80', rating: 4.9, reviewsCount: 85, sellerId: 'admin', stock: 60 },
  { id: 'e12', name: 'SwiftCharge Wireless Pad', description: 'Sleek 15W wireless charger for smartphones.', price: 1499, category: 'Electronics', image: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=800&q=80', rating: 4.2, reviewsCount: 920, sellerId: 'admin', stock: 200 },
  { id: 'e13', name: 'MacroPod Desktop Mic', description: 'Professional grade USB microphone for streaming.', price: 7999, discountPrice: 6499, category: 'Electronics', image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&q=80', rating: 4.6, reviewsCount: 215, sellerId: 'admin', stock: 45 },
  { id: 'e14', name: 'SkyShot Drone 4K', description: 'Portable drone with stabilized gimbal camera.', price: 55000, category: 'Electronics', image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80', rating: 4.5, reviewsCount: 110, sellerId: 'admin', stock: 18 },
  { id: 'e15', name: 'AudioStream Soundbar', description: 'Dolby Atmos home theater soundbar.', price: 18999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80', rating: 4.4, reviewsCount: 560, sellerId: 'admin', stock: 35 },
  { id: 'e16', name: 'TaskMaster Tablet 11"', description: 'Powerful tablet for creativity and productivity.', price: 42000, discountPrice: 38999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80', rating: 4.7, reviewsCount: 880, sellerId: 'admin', stock: 42 },
  { id: 'e17', name: 'ErgoMouse Wireless', description: 'Comfortable ergonomic design for long work hours.', price: 3500, category: 'Electronics', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80', rating: 4.8, reviewsCount: 1200, sellerId: 'admin', stock: 150 },
  { id: 'e18', name: 'CrystalClear Webcam 1080p', description: 'High definition webcam for video calls.', price: 4999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1612444530582-fc66183b16f7?w=800&q=80', rating: 4.3, reviewsCount: 340, sellerId: 'admin', stock: 90 },
  { id: 'e19', name: 'Portable SSD 1TB', description: 'Lightning fast external storage.', price: 9500, category: 'Electronics', image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?w=800&q=80', rating: 4.9, reviewsCount: 750, sellerId: 'admin', stock: 110 },
  { id: 'e20', name: 'Smart Home Hub Mini', description: 'Voice controlled smart assistant speaker.', price: 3499, discountPrice: 2999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800&q=80', rating: 4.5, reviewsCount: 4500, sellerId: 'admin', stock: 300 },

  // --- FASHION ---
  { id: 'f1', name: 'Vanguard Elite Runners', description: 'High-performance sneakers with responsive cushioning.', price: 12999, discountPrice: 9999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', rating: 4.9, reviewsCount: 210, sellerId: 'admin', stock: 100 },
  { id: 'f2', name: 'Velvet Midnight Evening Gown', description: 'Elegant floor-length velvet dress for premium events.', price: 18500, discountPrice: 14999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80', rating: 4.6, reviewsCount: 45, sellerId: 'admin', stock: 20 },
  { id: 'f3', name: 'Classic Leather Messenger Bag', description: 'Genuine full-grain leather bag with laptop compartment.', price: 7500, category: 'Fashion', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80', rating: 4.8, reviewsCount: 820, sellerId: 'admin', stock: 35 },
  { id: 'f6', name: 'Heritage Chronograph Watch', description: 'Automatic movement with leather strap.', price: 21000, category: 'Fashion', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80', rating: 4.9, reviewsCount: 95, sellerId: 'admin', stock: 15 },
  { id: 'f7', name: 'Cotton Crewneck Tee Pack', description: 'Set of 3 premium cotton basic t-shirts.', price: 1999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', rating: 4.7, reviewsCount: 3400, sellerId: 'admin', stock: 450 },
  { id: 'f8', name: 'Slim Fit Indigo Jeans', description: 'Stretch denim with a classic wash.', price: 4500, category: 'Fashion', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80', rating: 4.6, reviewsCount: 1200, sellerId: 'admin', stock: 180 },
  { id: 'f9', name: 'Suede Chelsea Boots', description: 'Italian suede boots with elastic side panels.', price: 9500, discountPrice: 7999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&q=80', rating: 4.8, reviewsCount: 230, sellerId: 'admin', stock: 55 },
  { id: 'f10', name: 'Floral Silk Scarf', description: 'Hand-painted silk scarf with vibrant patterns.', price: 2499, category: 'Fashion', image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80', rating: 4.5, reviewsCount: 88, sellerId: 'admin', stock: 120 },
  { id: 'f11', name: 'Athletic Compression Shorts', description: 'Moisture-wicking fabric for intense workouts.', price: 1499, category: 'Fashion', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80', rating: 4.3, reviewsCount: 560, sellerId: 'admin', stock: 300 },
  { id: 'f12', name: 'Knit Wool Beanie', description: 'Warm merino wool hat for chilly days.', price: 1299, category: 'Fashion', image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800&q=80', rating: 4.7, reviewsCount: 940, sellerId: 'admin', stock: 400 },
  { id: 'f13', name: 'Linen Summer Shirt', description: 'Breathable linen shirt for hot climates.', price: 3200, category: 'Fashion', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80', rating: 4.4, reviewsCount: 210, sellerId: 'admin', stock: 90 },
  { id: 'f14', name: 'Active Carry-on Backpack', description: 'Rugged water-resistant backpack for commuters.', price: 4999, discountPrice: 3499, category: 'Fashion', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80', rating: 4.6, reviewsCount: 1100, sellerId: 'admin', stock: 140 },
  { id: 'f15', name: 'Gold Pendant Necklace', description: '18K gold plated minimal circle pendant.', price: 2999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80', rating: 4.8, reviewsCount: 420, sellerId: 'admin', stock: 85 },
  { id: 'f16', name: 'Oversized Trench Coat', description: 'Classic beige trench with modern proportions.', price: 10500, category: 'Fashion', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80', rating: 4.7, reviewsCount: 65, sellerId: 'admin', stock: 22 },
  { id: 'f17', name: 'Performance Track Pants', description: 'Tapered fit with zippered pockets.', price: 2499, category: 'Fashion', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80', rating: 4.5, reviewsCount: 890, sellerId: 'admin', stock: 110 },
  { id: 'f18', name: 'Leather Bifold Wallet', description: 'Minimalist leather wallet with RFID protection.', price: 1999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80', rating: 4.6, reviewsCount: 1560, sellerId: 'admin', stock: 250 },
  { id: 'f20', name: 'Chunky Knit Sweater', description: 'Cozy wool blend sweater in oatmeal color.', price: 3999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80', rating: 4.8, reviewsCount: 440, sellerId: 'admin', stock: 65 },

  // --- HOME & KITCHEN ---
  { id: 'h1', name: 'Nordic Zen Coffee Table', description: 'Sustainable oak with a minimalist design.', price: 35000, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80', rating: 4.5, reviewsCount: 85, sellerId: 'admin', stock: 12 },
  { id: 'h2', name: 'Smart Chef Air Fryer', description: 'Healthier cooking with 90% less oil.', price: 8999, discountPrice: 6499, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800&q=80', rating: 4.6, reviewsCount: 2100, sellerId: 'admin', stock: 45 },
  { id: 'h3', name: 'Luxe Cotton Bedding Set', description: '1000 thread count Egyptian cotton.', price: 12500, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80', rating: 4.7, reviewsCount: 430, sellerId: 'admin', stock: 60 },
  { id: 'h4', name: 'Precision Espresso Machine', description: 'Professional grade barista station for home.', price: 45000, discountPrice: 39999, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1520970014086-2208d157c9e2?w=800&q=80', rating: 4.9, reviewsCount: 56, sellerId: 'admin', stock: 10 },
  { id: 'h5', name: 'Robot Vacuum Cleaner i7', description: 'Self-emptying robot with smart mapping.', price: 32000, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1518314916381-77a37c2a49ae?w=800&q=80', rating: 4.5, reviewsCount: 890, sellerId: 'admin', stock: 25 },
  { id: 'h6', name: 'Handcrafted Ceramic Plates', description: 'Set of 4 artisan dinner plates.', price: 3499, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80', rating: 4.8, reviewsCount: 320, sellerId: 'admin', stock: 40 },
  { id: 'h7', name: 'Memory Foam Pillow', description: 'Ergonomic neck support for deep sleep.', price: 2999, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1520006403909-838d6b92c22e?w=800&q=80', rating: 4.7, reviewsCount: 1560, sellerId: 'admin', stock: 120 },
  { id: 'h8', name: 'Velvet Accent Chair', description: 'Mid-century modern armchair in emerald.', price: 18500, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80', rating: 4.6, reviewsCount: 145, sellerId: 'admin', stock: 8 },
  { id: 'h11', name: 'Minimalist Wall Clock', description: 'Silent sweep movement with wooden frame.', price: 1599, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&q=80', rating: 4.3, reviewsCount: 310, sellerId: 'admin', stock: 200 },
  { id: 'h12', name: 'Aromatic Oil Diffuser', description: 'Ultrasonic mister with mood lighting.', price: 2499, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80', rating: 4.5, reviewsCount: 880, sellerId: 'admin', stock: 150 },
  { id: 'h13', name: 'Bamboo Cutting Board', description: 'Eco-friendly extra large kitchen board.', price: 1299, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&q=80', rating: 4.6, reviewsCount: 420, sellerId: 'admin', stock: 300 },
  { id: 'h14', name: 'Stainless Steel Toaster', description: '4-slot toaster with digital display.', price: 4200, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80', rating: 4.2, reviewsCount: 215, sellerId: 'admin', stock: 65 },
  { id: 'h15', name: 'Industrial Floor Lamp', description: 'Adjustable matte black metal lamp.', price: 5500, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=800&q=80', rating: 4.7, reviewsCount: 110, sellerId: 'admin', stock: 30 },
  { id: 'h16', name: 'Stackable Storage Bins', description: 'Set of 6 clear organizers for pantry.', price: 2100, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1603400521630-9f2de124b33b?w=800&q=80', rating: 4.8, reviewsCount: 2300, sellerId: 'admin', stock: 500 },
  { id: 'h17', name: 'Cotton Bath Towel Set', description: 'Luxury oversized 4-piece towel set.', price: 3999, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=800&q=80', rating: 4.5, reviewsCount: 760, sellerId: 'admin', stock: 180 },
  { id: 'h18', name: 'Digital Kitchen Scale', description: 'High precision slim glass scale.', price: 1199, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1604754742629-3e5728249d73?w=800&q=80', rating: 4.4, reviewsCount: 940, sellerId: 'admin', stock: 250 },
  { id: 'h20', name: 'Plush Area Rug', description: 'Soft shaggy rug for bedroom decor.', price: 6500, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?w=800&q=80', rating: 4.6, reviewsCount: 340, sellerId: 'admin', stock: 45 },

  // --- BEAUTY ---
  { id: 'b1', name: 'Radiance Vitamin C Serum', description: 'Brighten skin with high-potency Vitamin C.', price: 2499, discountPrice: 1899, category: 'Beauty', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80', rating: 4.7, reviewsCount: 1540, sellerId: 'admin', stock: 200 },
  { id: 'b2', name: 'Elite Grooming Kit for Men', description: 'Trimmer, beard oil, and luxury wash.', price: 4500, category: 'Beauty', image: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=800&q=80', rating: 4.5, reviewsCount: 650, sellerId: 'admin', stock: 80 },
  { id: 'b3', name: 'Hydrating Face Cream', description: 'Hyaluronic acid infused 24h moisturizer.', price: 1599, category: 'Beauty', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80', rating: 4.6, reviewsCount: 2300, sellerId: 'admin', stock: 350 },
  { id: 'b4', name: 'Velvet Lip Tint Set', description: '6 long-lasting matte lip colors.', price: 3200, category: 'Beauty', image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?w=800&q=80', rating: 4.4, reviewsCount: 420, sellerId: 'admin', stock: 110 },
  { id: 'b5', name: 'Argan Oil Hair Mask', description: 'Deep conditioning treatment for dry hair.', price: 1299, category: 'Beauty', image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&q=80', rating: 4.8, reviewsCount: 890, sellerId: 'admin', stock: 240 },
  { id: 'b6', name: 'Jade Roller & Gua Sha Set', description: 'Natural stone tools for facial massage.', price: 1499, category: 'Beauty', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&q=80', rating: 4.3, reviewsCount: 1200, sellerId: 'admin', stock: 500 },
  { id: 'b7', name: 'Signature Eau de Parfum', description: 'Floral and woody scent for everyday wear.', price: 5500, category: 'Beauty', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80', rating: 4.9, reviewsCount: 310, sellerId: 'admin', stock: 65 },
  { id: 'b10', name: 'Bamboo Charcoal Face Wash', description: 'Deep cleansing and oil control formula.', price: 499, category: 'Beauty', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80', rating: 4.2, reviewsCount: 2100, sellerId: 'admin', stock: 800 },
  { id: 'b11', name: 'Professional Makeup Brushes', description: '15 synthetic brushes with travel case.', price: 2800, category: 'Beauty', image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800&q=80', rating: 4.6, reviewsCount: 130, sellerId: 'admin', stock: 95 },
  { id: 'b12', name: 'Night Repair Eye Cream', description: 'Reduces dark circles and fine lines.', price: 1899, category: 'Beauty', image: 'https://images.unsplash.com/photo-1552046122-03184de85e08?w=800&q=80', rating: 4.7, reviewsCount: 880, sellerId: 'admin', stock: 140 },
  { id: 'b13', name: 'Body Yogurt Mango', description: 'Lightweight moisturizer for 48h hydration.', price: 799, category: 'Beauty', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80', rating: 4.4, reviewsCount: 1560, sellerId: 'admin', stock: 300 },
  { id: 'b14', name: 'Liquid Highlighter', description: 'Instant glow with golden shimmer.', price: 1200, category: 'Beauty', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80', rating: 4.5, reviewsCount: 340, sellerId: 'admin', stock: 180 },

  // --- BOOKS ---
  { id: 'bk1', name: 'The Art of AI (Hardcover)', description: 'How Artificial Intelligence is reshaping art.', price: 1299, category: 'Books', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=800&q=80', rating: 4.9, reviewsCount: 320, sellerId: 'admin', stock: 150 },
  { id: 'bk2', name: 'Gourmet World Flavors', description: 'Over 200 recipes from around the globe.', price: 2199, discountPrice: 1799, category: 'Books', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80', rating: 4.8, reviewsCount: 89, sellerId: 'admin', stock: 40 },
  { id: 'bk3', name: 'Zen and the City', description: 'Finding peace in a hectic modern world.', price: 499, category: 'Books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80', rating: 4.7, reviewsCount: 560, sellerId: 'admin', stock: 200 },
  { id: 'bk5', name: 'Python for Masters', description: 'Advanced programming guide for engineers.', price: 2500, category: 'Books', image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800&q=80', rating: 4.9, reviewsCount: 210, sellerId: 'admin', stock: 85 },
  { id: 'bk6', name: 'History of Lost Empires', description: 'Archaeological study of fallen civilizations.', price: 1599, category: 'Books', image: 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=800&q=80', rating: 4.6, reviewsCount: 85, sellerId: 'admin', stock: 50 },
  { id: 'bk7', name: 'Space Exploration 2050', description: 'Futuristic outlook on colonizing Mars.', price: 1899, category: 'Books', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80', rating: 4.8, reviewsCount: 130, sellerId: 'admin', stock: 65 },
  { id: 'bk8', name: 'Mindful Cooking', description: 'Recipes for wellness and concentration.', price: 999, category: 'Books', image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=800&q=80', rating: 4.4, reviewsCount: 420, sellerId: 'admin', stock: 110 },
  { id: 'bk9', name: 'The Startup Blueprint', description: 'Scaling business from zero to million.', price: 699, category: 'Books', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80', rating: 4.7, reviewsCount: 780, sellerId: 'admin', stock: 240 },
  { id: 'bk12', name: 'The Great Ocean Odyssey', description: 'Illustrated guide to deep sea life.', price: 2800, category: 'Books', image: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800&q=80', rating: 4.7, reviewsCount: 95, sellerId: 'admin', stock: 38 },
  { id: 'bk13', name: 'Minimalist Lifestyle', description: 'Declutter your home and your mind.', price: 349, category: 'Books', image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&q=80', rating: 4.3, reviewsCount: 2300, sellerId: 'admin', stock: 600 },
  { id: 'bk14', name: 'Epic Fantasy Saga Vol 1', description: 'Dragons, kings, and ancient magic.', price: 850, category: 'Books', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80', rating: 4.6, reviewsCount: 5600, sellerId: 'admin', stock: 1200 },

  // --- TOYS & GAMES ---
  { id: 't1', name: 'RoboQuest Coding Bot', description: 'Interactive robot for learning programming.', price: 5999, category: 'Toys & Games', image: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&q=80', rating: 4.7, reviewsCount: 145, sellerId: 'admin', stock: 55 },
  { id: 't3', name: 'Classic Wooden Chess', description: 'Hand-carved magnetic travel chess set.', price: 2499, category: 'Toys & Games', image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=800&q=80', rating: 4.8, reviewsCount: 880, sellerId: 'admin', stock: 75 },
  { id: 't5', name: 'Electric Guitar Toy', description: 'Musical introduction for aspiring rockers.', price: 1800, category: 'Toys & Games', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', rating: 4.4, reviewsCount: 310, sellerId: 'admin', stock: 100 },
  { id: 't6', name: 'Magical Castle Puzzle', description: '1000 piece glow-in-the-dark jigsaw puzzle.', price: 1200, category: 'Toys & Games', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80', rating: 4.5, reviewsCount: 420, sellerId: 'admin', stock: 200 },
  { id: 't9', name: 'Art & Craft Studio Box', description: 'Complete set of paints, clays, and papers.', price: 3200, category: 'Toys & Games', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80', rating: 4.7, reviewsCount: 230, sellerId: 'admin', stock: 90 },
  { id: 't10', name: 'Eco-Solar Science Kit', description: 'Build 14 different solar-powered gadgets.', price: 2100, category: 'Toys & Games', image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80', rating: 4.5, reviewsCount: 110, sellerId: 'admin', stock: 130 },

  // --- HOME MADE ---
  { id: 'hm1', name: 'Artisanal Hand-Thrown Pottery Vase', description: 'Unique, hand-crafted ceramic vase with a reactive glaze finish. Perfect for modern home decor.', price: 2450, category: 'Home Made', image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&q=80', rating: 4.9, reviewsCount: 45, sellerId: 'local_artisan_1', stock: 10 },
  { id: 'hm2', name: 'Grandmas Secret Recipe Butter Biscuits', description: 'Traditional home-made butter biscuits baked in small batches. No preservatives, just pure love.', price: 350, category: 'Home Made', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80', rating: 4.8, reviewsCount: 156, sellerId: 'home_baker_1', stock: 50 },
  { id: 'hm3', name: 'Dark Silk Artisan Truffles', description: 'Premium home-made dark chocolate truffles with a silky ganache center. Box of 12.', price: 899, discountPrice: 750, category: 'Home Made', image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=800&q=80', rating: 5.0, reviewsCount: 88, sellerId: 'chocolatier_local', stock: 20 },
  { id: 'hm4', name: 'Hand-Woven Indigo Cotton Throw', description: 'Beautifully textured throw blanket hand-loomed by local weavers using organic indigo dye.', price: 4200, category: 'Home Made', image: 'https://images.unsplash.com/photo-1606103836293-0a063ee20566?w=800&q=80', rating: 4.7, reviewsCount: 32, sellerId: 'textile_guild_1', stock: 5 },
  { id: 'hm5', name: 'Hand-Painted Terracotta Planter', description: 'Vibrant hand-painted patterns on traditional terracotta. Adds a splash of color to your balcony.', price: 1200, category: 'Home Made', image: 'https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=800&q=80', rating: 4.6, reviewsCount: 22, sellerId: 'pottery_studio_2', stock: 15 },
  { id: 'hm6', name: 'Spiced Almond & Honey Cookies', description: 'Wholesome home-made cookies packed with roasted almonds and organic honey.', price: 450, category: 'Home Made', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80', rating: 4.9, reviewsCount: 64, sellerId: 'home_baker_1', stock: 40 },
  { id: 'hm7', name: 'Himalayan Salt Caramel Chocolates', description: 'Hand-dipped milk chocolates with a gooey salted caramel center. A local favorite.', price: 650, category: 'Home Made', image: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800&q=80', rating: 4.8, reviewsCount: 110, sellerId: 'chocolatier_local', stock: 30 },
  { id: 'hm8', name: 'Hand-Loomed Silk Scarf', description: 'Luxurious 100% pure silk scarf, hand-dyed and loomed using traditional techniques.', price: 3500, discountPrice: 2800, category: 'Home Made', image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80', rating: 5.0, reviewsCount: 18, sellerId: 'textile_guild_1', stock: 8 }
];

export const ICONS = {
  Cart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Store: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Sparkles: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  Movie: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
    </svg>
  ),
  Pin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
};
