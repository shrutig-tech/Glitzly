// ============================================
// Glitzly - Complete Mock Data for Demo Mode
// ============================================

// ===== DEMO USERS =====
export const DEMO_USERS = [
  {
    _id: 'user-1',
    name: 'Aarav Patel',
    email: 'customer@glitzly.com',
    password: 'password123',
    phone: '9876543210',
    role: 'customer',
    city: 'mumbai',
  },
  {
    _id: 'user-2',
    name: 'Priya Sharma',
    email: 'priya@glitzly.com',
    password: 'password123',
    phone: '9876543211',
    role: 'owner',
    city: 'mumbai',
  },
  {
    _id: 'user-admin',
    name: 'Admin',
    email: 'admin@glitzly.com',
    password: 'admin123',
    phone: '9000000000',
    role: 'admin',
    city: 'mumbai',
  },
];

// ===== SALONS =====
export const MOCK_SALONS = [
  {
    _id: 's1',
    name: 'Luxe Hair Studio',
    description: 'Premium unisex salon in the heart of Mumbai. We specialize in international hair trends, keratin treatments, and bridal packages. Our expert stylists bring 10+ years of experience and use only top-tier L\'Oréal and Schwarzkopf products. Step in for a luxurious pampering experience.',
    address: '34, Linking Road, Bandra West',
    city: 'mumbai',
    state: 'Maharashtra',
    pincode: '400050',
    phone: '9876543210',
    email: 'hello@luxehairstudio.com',
    coverImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
    category: 'unisex',
    rating: 4.8,
    totalReviews: 324,
    openTime: '09:00',
    closeTime: '21:00',
    daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    facilities: ['AC', 'WiFi', 'Parking', 'Card Payment', 'Kids Friendly'],
    featured: true,
    owner: 'user-2',
  },
  {
    _id: 's2',
    name: 'The Dapper Den',
    description: 'Delhi\'s finest men\'s grooming lounge. From classic shaves to modern fades, our master barbers craft the perfect look for every gentleman. Enjoy complimentary chai, hot towel service, and a relaxed atmosphere. Walk in as a man, walk out as a legend.',
    address: '12, Khan Market, Central Delhi',
    city: 'delhi',
    state: 'Delhi',
    pincode: '110003',
    phone: '9876543212',
    email: 'book@thedapperden.in',
    coverImage: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80',
    category: 'men',
    rating: 4.7,
    totalReviews: 218,
    openTime: '10:00',
    closeTime: '20:00',
    daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    facilities: ['AC', 'WiFi', 'Card Payment', 'Hot Towel', 'Complimentary Drinks'],
    featured: true,
    owner: 'user-2',
  },
  {
    _id: 's3',
    name: 'Glow & Grace Beauty Lounge',
    description: 'A luxurious women-only beauty lounge in Koramangala, Bangalore. We offer everything from HD makeup and bridal packages to relaxing spa therapies and advanced skin treatments. Our all-female staff ensures a comfortable and private experience.',
    address: '78, 80 Feet Road, Koramangala 4th Block',
    city: 'bangalore',
    state: 'Karnataka',
    pincode: '560034',
    phone: '9876543213',
    email: 'hello@glowandgrace.in',
    coverImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    category: 'women',
    rating: 4.9,
    totalReviews: 512,
    openTime: '09:30',
    closeTime: '20:30',
    daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    facilities: ['AC', 'WiFi', 'Parking', 'Card Payment', 'Private Rooms', 'Bridal Suite'],
    featured: true,
    owner: 'user-2',
  },
  {
    _id: 's4',
    name: 'Serenity Spa & Wellness',
    description: 'Hyderabad\'s premier spa destination in Jubilee Hills. Offering authentic Ayurvedic treatments, Swedish massages, and rejuvenating facials. Our therapists are trained in traditional and modern wellness techniques. Escape the city buzz and find your inner peace.',
    address: '45, Road No. 10, Jubilee Hills',
    city: 'hyderabad',
    state: 'Telangana',
    pincode: '500033',
    phone: '9876543214',
    email: 'relax@serenityspa.in',
    coverImage: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
    category: 'unisex',
    rating: 4.6,
    totalReviews: 189,
    openTime: '08:00',
    closeTime: '22:00',
    daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    facilities: ['AC', 'WiFi', 'Parking', 'Card Payment', 'Steam Room', 'Jacuzzi', 'Locker Room'],
    featured: true,
    owner: 'user-2',
  },
  {
    _id: 's5',
    name: 'Nailz & Beyond',
    description: 'Pune\'s trendiest nail studio in Koregaon Park. From gel extensions to stunning nail art, our certified technicians create masterpieces on your fingertips. We also offer eyelash extensions, eyebrow shaping, and quick beauty fixes.',
    address: '23, Lane 7, Koregaon Park',
    city: 'pune',
    state: 'Maharashtra',
    pincode: '411001',
    phone: '9876543215',
    email: 'book@nailzbeyond.com',
    coverImage: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
    category: 'women',
    rating: 4.5,
    totalReviews: 156,
    openTime: '10:00',
    closeTime: '20:00',
    daysOpen: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    facilities: ['AC', 'WiFi', 'Card Payment', 'Instagram Corner'],
    featured: true,
    owner: 'user-2',
  },
  {
    _id: 's6',
    name: 'Royal Bridal Studio',
    description: 'Chennai\'s most sought-after bridal studio in T. Nagar. Specializing in South Indian bridal looks, engagement makeup, pre-wedding shoots, and complete bridal packages. Our award-winning team has styled 2000+ brides. Book your dream look today.',
    address: '56, Usman Road, T. Nagar',
    city: 'chennai',
    state: 'Tamil Nadu',
    pincode: '600017',
    phone: '9876543216',
    email: 'bride@royalstudio.in',
    coverImage: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=800&q=80',
    category: 'women',
    rating: 4.9,
    totalReviews: 438,
    openTime: '09:00',
    closeTime: '21:00',
    daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    facilities: ['AC', 'WiFi', 'Parking', 'Card Payment', 'Bridal Suite', 'Trial Room', 'Refreshments'],
    featured: true,
    owner: 'user-2',
  },
  {
    _id: 's7',
    name: 'Urban Edge Grooming',
    description: 'Jaipur\'s modern men\'s grooming studio in Malviya Nagar. Offering precision haircuts, beard sculpting, facials for men, and grooming packages. Our space is designed for the modern man who values style and self-care. Free beard oil with every visit!',
    address: '89, D-Block, Malviya Nagar',
    city: 'jaipur',
    state: 'Rajasthan',
    pincode: '302017',
    phone: '9876543217',
    email: 'style@urbanedge.in',
    coverImage: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80',
    category: 'men',
    rating: 4.4,
    totalReviews: 142,
    openTime: '10:00',
    closeTime: '20:30',
    daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    facilities: ['AC', 'WiFi', 'Card Payment', 'Magazines', 'Complimentary Drinks'],
    featured: false,
    owner: 'user-2',
  },
  {
    _id: 's8',
    name: 'Aura Skin & Hair Clinic',
    description: 'Kolkata\'s top-rated skin and hair clinic in Park Street. Combining medical expertise with beauty treatments — we offer laser hair removal, chemical peels, PRP therapy, anti-aging facials, and advanced hair treatments. Consultation with certified dermatologists included.',
    address: '14, Park Street, Middleton Row',
    city: 'kolkata',
    state: 'West Bengal',
    pincode: '700016',
    phone: '9876543218',
    email: 'care@auraskinclinic.in',
    coverImage: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    category: 'unisex',
    rating: 4.7,
    totalReviews: 267,
    openTime: '09:00',
    closeTime: '19:00',
    daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    facilities: ['AC', 'WiFi', 'Parking', 'Card Payment', 'Consultation Room', 'Medical Grade Equipment'],
    featured: true,
    owner: 'user-2',
  },
];

// ===== SERVICES =====
export const MOCK_SERVICES = [
  // ----- Salon s1: Luxe Hair Studio (Mumbai, Unisex) -----
  { _id: 'svc-s1-1', salon: 's1', name: 'Haircut & Blow Dry', description: 'Professional haircut with shampoo wash and blow-dry styling', price: 599, duration: 45, category: 'Hair', gender: 'unisex' },
  { _id: 'svc-s1-2', salon: 's1', name: 'Hair Color - Global', description: 'Full head coloring with L\'Oréal premium ammonia-free colors', price: 2499, duration: 120, category: 'Hair', gender: 'unisex' },
  { _id: 'svc-s1-3', salon: 's1', name: 'Keratin Treatment', description: 'Brazilian keratin smoothening for silky, frizz-free hair lasting 3-4 months', price: 4999, duration: 180, category: 'Hair', gender: 'unisex' },
  { _id: 'svc-s1-4', salon: 's1', name: 'Bridal Makeup Package', description: 'Complete bridal look with HD makeup, hairstyling, draping assistance & touch-ups', price: 15000, duration: 240, category: 'Makeup', gender: 'women' },
  { _id: 'svc-s1-5', salon: 's1', name: 'Luxury Facial', description: 'Gold-infused anti-aging facial with deep cleansing and hydration', price: 1499, duration: 60, category: 'Skin', gender: 'unisex' },
  { _id: 'svc-s1-6', salon: 's1', name: 'Hair Spa Treatment', description: 'Deep conditioning hair spa with scalp massage and steam therapy', price: 999, duration: 60, category: 'Hair', gender: 'unisex' },
  { _id: 'svc-s1-7', salon: 's1', name: 'Full Body Waxing', description: 'Complete body waxing with Rica Italian wax for smooth, lasting results', price: 1999, duration: 90, category: 'Waxing', gender: 'women' },

  // ----- Salon s2: The Dapper Den (Delhi, Men) -----
  { _id: 'svc-s2-1', salon: 's2', name: 'Classic Haircut', description: 'Precision haircut with hot towel and styling. Includes wash & blow dry', price: 399, duration: 30, category: 'Hair', gender: 'men' },
  { _id: 'svc-s2-2', salon: 's2', name: 'Beard Sculpting', description: 'Expert beard trim, shaping and styling with premium beard oil finish', price: 299, duration: 20, category: 'Beard', gender: 'men' },
  { _id: 'svc-s2-3', salon: 's2', name: 'Royal Shave', description: 'Traditional hot towel shave with straight razor, pre-shave oil and aftershave balm', price: 499, duration: 30, category: 'Beard', gender: 'men' },
  { _id: 'svc-s2-4', salon: 's2', name: 'Hair Color for Men', description: 'Natural-looking hair color covering greys, lasts 4-6 weeks', price: 799, duration: 45, category: 'Hair', gender: 'men' },
  { _id: 'svc-s2-5', salon: 's2', name: 'Men\'s Facial', description: 'Deep cleansing facial designed for men\'s skin with charcoal detox', price: 699, duration: 40, category: 'Facial', gender: 'men' },
  { _id: 'svc-s2-6', salon: 's2', name: 'Haircut + Beard Combo', description: 'Complete grooming package: precision cut, beard trim, wash & style', price: 599, duration: 45, category: 'Hair', gender: 'men' },

  // ----- Salon s3: Glow & Grace Beauty Lounge (Bangalore, Women) -----
  { _id: 'svc-s3-1', salon: 's3', name: 'HD Party Makeup', description: 'Glamorous party look with HD foundation, contouring, and eye makeup', price: 3499, duration: 90, category: 'Makeup', gender: 'women' },
  { _id: 'svc-s3-2', salon: 's3', name: 'Bridal Package Deluxe', description: 'Premium bridal makeup, hairstyling, saree draping, mehendi-day look, reception look', price: 25000, duration: 300, category: 'Makeup', gender: 'women' },
  { _id: 'svc-s3-3', salon: 's3', name: 'Hair Straightening', description: 'Permanent straightening with Japanese technique, 6-month guarantee', price: 5999, duration: 180, category: 'Hair', gender: 'women' },
  { _id: 'svc-s3-4', salon: 's3', name: 'Luxury Spa Facial', description: 'Multi-step facial with vitamin C serum, gold mask, and LED therapy', price: 2499, duration: 75, category: 'Skin', gender: 'women' },
  { _id: 'svc-s3-5', salon: 's3', name: 'Full Arm Waxing', description: 'Smooth waxing with soothing aloe vera gel post-treatment', price: 499, duration: 30, category: 'Waxing', gender: 'women' },
  { _id: 'svc-s3-6', salon: 's3', name: 'Eyebrow Threading & Shaping', description: 'Perfect arch shaping with precision threading technique', price: 149, duration: 15, category: 'Other', gender: 'women' },
  { _id: 'svc-s3-7', salon: 's3', name: 'Manicure & Pedicure Combo', description: 'Relaxing mani-pedi with scrub, massage, and gel polish', price: 1299, duration: 75, category: 'Nails', gender: 'women' },

  // ----- Salon s4: Serenity Spa & Wellness (Hyderabad, Unisex) -----
  { _id: 'svc-s4-1', salon: 's4', name: 'Swedish Full Body Massage', description: 'Relaxing 60-minute full body massage with aromatic essential oils', price: 1999, duration: 60, category: 'Massage', gender: 'unisex' },
  { _id: 'svc-s4-2', salon: 's4', name: 'Ayurvedic Abhyanga', description: 'Traditional warm oil massage with herbal Ayurvedic oils for deep relaxation', price: 2499, duration: 75, category: 'Massage', gender: 'unisex' },
  { _id: 'svc-s4-3', salon: 's4', name: 'Aromatherapy Facial', description: 'Calming facial with essential oils, perfect for stress relief and skin glow', price: 1499, duration: 60, category: 'Facial', gender: 'unisex' },
  { _id: 'svc-s4-4', salon: 's4', name: 'Hot Stone Therapy', description: 'Heated volcanic stone massage for deep muscle tension relief', price: 2999, duration: 90, category: 'Spa', gender: 'unisex' },
  { _id: 'svc-s4-5', salon: 's4', name: 'Head & Shoulder Massage', description: 'Targeted tension relief massage focusing on head, neck and shoulders', price: 799, duration: 30, category: 'Massage', gender: 'unisex' },
  { _id: 'svc-s4-6', salon: 's4', name: 'Body Scrub & Wrap', description: 'Exfoliating coffee body scrub followed by hydrating body wrap', price: 3499, duration: 90, category: 'Spa', gender: 'unisex' },

  // ----- Salon s5: Nailz & Beyond (Pune, Women) -----
  { _id: 'svc-s5-1', salon: 's5', name: 'Gel Nail Extensions', description: 'Full set of gel nail extensions with shape and length of your choice', price: 1999, duration: 90, category: 'Nails', gender: 'women' },
  { _id: 'svc-s5-2', salon: 's5', name: 'Nail Art - Premium', description: 'Custom nail art designs — glitter, marble, French, ombré & more', price: 999, duration: 60, category: 'Nails', gender: 'women' },
  { _id: 'svc-s5-3', salon: 's5', name: 'Classic Manicure', description: 'Nail shaping, cuticle care, hand massage and polish application', price: 499, duration: 30, category: 'Nails', gender: 'women' },
  { _id: 'svc-s5-4', salon: 's5', name: 'Spa Pedicure', description: 'Relaxing foot soak, scrub, callus removal, massage and polish', price: 699, duration: 45, category: 'Nails', gender: 'women' },
  { _id: 'svc-s5-5', salon: 's5', name: 'Eyelash Extensions', description: 'Natural-look individual lash extensions lasting 3-4 weeks', price: 1499, duration: 60, category: 'Other', gender: 'women' },
  { _id: 'svc-s5-6', salon: 's5', name: 'Eyebrow Tinting', description: 'Semi-permanent eyebrow tint for fuller, defined brows', price: 399, duration: 20, category: 'Other', gender: 'women' },

  // ----- Salon s6: Royal Bridal Studio (Chennai, Women) -----
  { _id: 'svc-s6-1', salon: 's6', name: 'South Indian Bridal Makeup', description: 'Traditional South Indian bridal look with silk saree draping and flower arrangement', price: 18000, duration: 240, category: 'Makeup', gender: 'women' },
  { _id: 'svc-s6-2', salon: 's6', name: 'Engagement Makeup', description: 'Elegant engagement look with airbrush makeup and hairstyling', price: 8000, duration: 150, category: 'Makeup', gender: 'women' },
  { _id: 'svc-s6-3', salon: 's6', name: 'Pre-Wedding Shoot Makeup', description: 'Camera-ready makeup for pre-wedding photoshoot with touch-up kit', price: 5999, duration: 120, category: 'Makeup', gender: 'women' },
  { _id: 'svc-s6-4', salon: 's6', name: 'Bridal Mehendi', description: 'Intricate bridal mehendi for both hands and feet with premium henna', price: 3500, duration: 180, category: 'Other', gender: 'women' },
  { _id: 'svc-s6-5', salon: 's6', name: 'Bridal Hair Styling', description: 'Elaborate bridal updo or open hair styling with flowers and accessories', price: 3000, duration: 90, category: 'Hair', gender: 'women' },
  { _id: 'svc-s6-6', salon: 's6', name: 'Pre-Bridal Package (5 Sessions)', description: 'Complete pre-bridal glow: facials, body polishing, threading, waxing, hair spa', price: 12000, duration: 300, category: 'Skin', gender: 'women' },

  // ----- Salon s7: Urban Edge Grooming (Jaipur, Men) -----
  { _id: 'svc-s7-1', salon: 's7', name: 'Fade Haircut', description: 'Trendy skin fade or taper fade with precision clipper work', price: 349, duration: 30, category: 'Hair', gender: 'men' },
  { _id: 'svc-s7-2', salon: 's7', name: 'Beard Trim & Oil', description: 'Shape-up trim with hot towel and premium beard oil application', price: 249, duration: 20, category: 'Beard', gender: 'men' },
  { _id: 'svc-s7-3', salon: 's7', name: 'Hair Colour - Highlights', description: 'Stylish highlights or streaks for a bold new look', price: 1499, duration: 90, category: 'Hair', gender: 'men' },
  { _id: 'svc-s7-4', salon: 's7', name: 'Detan Face Pack', description: 'Tan removal face pack with cooling effect, perfect for Rajasthan sun', price: 399, duration: 25, category: 'Facial', gender: 'men' },
  { _id: 'svc-s7-5', salon: 's7', name: 'Head Massage - Champi', description: 'Traditional Indian head massage with warm coconut oil', price: 299, duration: 20, category: 'Massage', gender: 'men' },

  // ----- Salon s8: Aura Skin & Hair Clinic (Kolkata, Unisex) -----
  { _id: 'svc-s8-1', salon: 's8', name: 'Derma Facial - HydraFacial', description: 'Medical-grade HydraFacial for deep pore cleansing and hydration', price: 3999, duration: 60, category: 'Skin', gender: 'unisex' },
  { _id: 'svc-s8-2', salon: 's8', name: 'Chemical Peel', description: 'Glycolic acid peel for pigmentation, acne scars, and skin brightening', price: 2499, duration: 45, category: 'Skin', gender: 'unisex' },
  { _id: 'svc-s8-3', salon: 's8', name: 'Laser Hair Removal (Underarm)', description: 'Permanent reduction with advanced diode laser technology', price: 1999, duration: 30, category: 'Skin', gender: 'unisex' },
  { _id: 'svc-s8-4', salon: 's8', name: 'PRP Hair Treatment', description: 'Platelet-Rich Plasma therapy for hair regrowth and thinning prevention', price: 4999, duration: 60, category: 'Hair', gender: 'unisex' },
  { _id: 'svc-s8-5', salon: 's8', name: 'Anti-Aging Facial', description: 'Collagen-boosting facial with micro-current therapy and retinol serum', price: 2999, duration: 75, category: 'Facial', gender: 'unisex' },
  { _id: 'svc-s8-6', salon: 's8', name: 'Acne Treatment Session', description: 'Targeted acne treatment with blue light therapy and salicylic acid', price: 1799, duration: 45, category: 'Skin', gender: 'unisex' },
];

// ===== MOCK REVIEWS (seed data) =====
export const MOCK_REVIEWS = [
  { _id: 'rev-1', salonId: 's1', userId: 'user-1', userName: 'Aarav Patel', rating: 5, comment: 'Amazing experience! The haircut was exactly what I wanted. Staff is super friendly and professional. Will definitely come back!', createdAt: '2026-02-20T10:30:00Z' },
  { _id: 'rev-2', salonId: 's1', userId: 'user-seed-1', userName: 'Meera Iyer', rating: 4, comment: 'Great salon with excellent hygiene. Loved the keratin treatment. Slightly pricey but worth it.', createdAt: '2026-02-18T14:00:00Z' },
  { _id: 'rev-3', salonId: 's1', userId: 'user-seed-2', userName: 'Rohit Malhotra', rating: 5, comment: 'Best salon in Bandra! My go-to place for haircuts. The hot towel service is a nice touch.', createdAt: '2026-02-15T09:00:00Z' },
  { _id: 'rev-4', salonId: 's2', userId: 'user-seed-3', userName: 'Vikram Singh', rating: 5, comment: 'The royal shave experience was incredible. Felt like a king! The barbers really know their craft.', createdAt: '2026-02-22T11:00:00Z' },
  { _id: 'rev-5', salonId: 's2', userId: 'user-seed-4', userName: 'Amit Kapoor', rating: 4, comment: 'Clean and well-maintained. Got a perfect fade. Free chai was a bonus!', createdAt: '2026-02-19T16:30:00Z' },
  { _id: 'rev-6', salonId: 's3', userId: 'user-seed-5', userName: 'Sneha Reddy', rating: 5, comment: 'Absolutely love this place! Got bridal makeup done here and received so many compliments. The team is talented and patient.', createdAt: '2026-02-25T12:00:00Z' },
  { _id: 'rev-7', salonId: 's3', userId: 'user-seed-6', userName: 'Kavya Nair', rating: 5, comment: 'Perfect eyebrow threading! Quick, clean and comfortable. The private rooms are a great feature.', createdAt: '2026-02-21T13:45:00Z' },
  { _id: 'rev-8', salonId: 's4', userId: 'user-seed-7', userName: 'Ravi Teja', rating: 5, comment: 'The Abhyanga massage was deeply relaxing. Felt like a new person after. Highly recommend!', createdAt: '2026-02-23T17:00:00Z' },
  { _id: 'rev-9', salonId: 's4', userId: 'user-1', userName: 'Aarav Patel', rating: 4, comment: 'Went for the Swedish massage. Very professional therapists. The steam room is a nice addition.', createdAt: '2026-02-17T10:00:00Z' },
  { _id: 'rev-10', salonId: 's5', userId: 'user-seed-8', userName: 'Pooja Deshmukh', rating: 5, comment: 'Best nail art in Pune! They recreated my Pinterest design perfectly. Love the Instagram corner too!', createdAt: '2026-02-24T15:00:00Z' },
  { _id: 'rev-11', salonId: 's6', userId: 'user-seed-9', userName: 'Lakshmi Subramanian', rating: 5, comment: 'Got my South Indian bridal look done here. It was absolutely stunning. They understand traditional aesthetics perfectly.', createdAt: '2026-02-26T08:00:00Z' },
  { _id: 'rev-12', salonId: 's7', userId: 'user-seed-10', userName: 'Arjun Shekhawat', rating: 4, comment: 'Good vibes and great grooming. The fade haircut was on point. Free beard oil is a nice touch!', createdAt: '2026-02-20T11:30:00Z' },
  { _id: 'rev-13', salonId: 's8', userId: 'user-seed-11', userName: 'Ananya Bose', rating: 5, comment: 'The HydraFacial was amazing. My skin has never felt this clean. The dermatologist consultation was very helpful.', createdAt: '2026-02-27T14:00:00Z' },
  { _id: 'rev-14', salonId: 's8', userId: 'user-seed-12', userName: 'Debashish Roy', rating: 4, comment: 'Got PRP treatment for hair thinning. Professional setup, very hygienic. Seeing results after 3 sessions.', createdAt: '2026-02-16T09:30:00Z' },
];

// ===== HELPER: Get services for a salon =====
export const getServicesBySalon = (salonId) => {
  return MOCK_SERVICES.filter(s => s.salon === salonId);
};

// ===== HELPER: Get salon by ID =====
export const getSalonById = (salonId) => {
  return MOCK_SALONS.find(s => s._id === salonId);
};

// ===== HELPER: Get featured salons =====
export const getFeaturedSalons = () => {
  return MOCK_SALONS.filter(s => s.featured);
};

// ===== HELPER: Search & filter salons =====
export const searchSalons = ({ search = '', city = '', category = '', page = 1, limit = 12 }) => {
  let filtered = [...MOCK_SALONS];

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.address.toLowerCase().includes(q) ||
      MOCK_SERVICES.some(svc => svc.salon === s._id && (
        svc.name.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q)
      ))
    );
  }

  if (city) {
    filtered = filtered.filter(s => s.city.toLowerCase() === city.toLowerCase());
  }

  if (category) {
    filtered = filtered.filter(s => s.category === category);
  }

  const total = filtered.length;
  const pages = Math.ceil(total / limit) || 1;
  const start = (page - 1) * limit;
  const salons = filtered.slice(start, start + limit);

  return { salons, total, pages, page };
};

// ===== HELPER: Get reviews for a salon =====
export const getReviewsBySalon = (salonId) => {
  const stored = JSON.parse(localStorage.getItem('glitzly_reviews') || '[]');
  const seed = MOCK_REVIEWS.filter(r => r.salonId === salonId);
  const userReviews = stored.filter(r => r.salonId === salonId);
  return [...userReviews, ...seed];
};

// ===== HELPER: Get all reviews =====
export const getAllReviews = () => {
  const stored = JSON.parse(localStorage.getItem('glitzly_reviews') || '[]');
  return [...stored, ...MOCK_REVIEWS];
};

// ===== HELPER: Get all users (demo + registered) =====
export const getAllUsers = () => {
  const registered = JSON.parse(localStorage.getItem('glitzly_registered_users') || '[]');
  return [...DEMO_USERS, ...registered];
};

// ===== HELPER: Get all bookings =====
export const getAllBookings = () => {
  return JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
};
