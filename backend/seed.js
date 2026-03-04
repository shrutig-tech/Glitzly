const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Salon = require('./models/Salon');
const Service = require('./models/Service');

const connectDB = require('./config/db');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Salon.deleteMany({});
    await Service.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create salon owners
    const owners = await User.create([
      {
        name: 'Priya Sharma',
        email: 'priya@glitzly.com',
        password: 'password123',
        phone: '9876543210',
        role: 'owner',
        city: 'mumbai',
      },
      {
        name: 'Rahul Verma',
        email: 'rahul@glitzly.com',
        password: 'password123',
        phone: '9876543211',
        role: 'owner',
        city: 'delhi',
      },
      {
        name: 'Anjali Patel',
        email: 'anjali@glitzly.com',
        password: 'password123',
        phone: '9876543212',
        role: 'owner',
        city: 'bangalore',
      },
      {
        name: 'Vikram Singh',
        email: 'vikram@glitzly.com',
        password: 'password123',
        phone: '9876543213',
        role: 'owner',
        city: 'hyderabad',
      },
      {
        name: 'Neha Gupta',
        email: 'neha@glitzly.com',
        password: 'password123',
        phone: '9876543214',
        role: 'owner',
        city: 'pune',
      },
      {
        name: 'Arjun Reddy',
        email: 'arjun@glitzly.com',
        password: 'password123',
        phone: '9876543215',
        role: 'owner',
        city: 'chennai',
      },
    ]);

    // Create a test customer
    await User.create({
      name: 'Test Customer',
      email: 'customer@glitzly.com',
      password: 'password123',
      phone: '9876543200',
      role: 'customer',
      city: 'mumbai',
    });

    console.log('👥 Created users');

    // Create salons
    const salons = await Salon.create([
      {
        owner: owners[0]._id,
        name: 'Glam Studio by Priya',
        description: 'Premium unisex salon offering world-class hair, skin, and beauty services in the heart of Mumbai. Our expert stylists bring international trends to Indian beauty.',
        address: '15, Linking Road, Bandra West',
        city: 'mumbai',
        state: 'Maharashtra',
        pincode: '400050',
        phone: '9876543210',
        email: 'glamstudio@glitzly.com',
        coverImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
        category: 'unisex',
        rating: 4.8,
        totalReviews: 234,
        openTime: '09:00',
        closeTime: '21:00',
        daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        facilities: ['AC', 'WiFi', 'Parking', 'Card Payment'],
      },
      {
        owner: owners[1]._id,
        name: 'Dapper Men\'s Lounge',
        description: 'Delhi\'s finest men\'s grooming destination. From classic haircuts to luxury beard grooming, we redefine men\'s grooming experience.',
        address: '42, Connaught Place, Block A',
        city: 'delhi',
        state: 'Delhi',
        pincode: '110001',
        phone: '9876543211',
        email: 'dapper@glitzly.com',
        coverImage: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80',
        category: 'men',
        rating: 4.6,
        totalReviews: 189,
        openTime: '10:00',
        closeTime: '20:00',
        daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        facilities: ['AC', 'WiFi', 'Card Payment', 'Magazine Corner'],
      },
      {
        owner: owners[2]._id,
        name: 'Aura Beauty Wellness',
        description: 'Bangalore\'s top-rated women\'s beauty and wellness center. Specializing in bridal makeup, hair treatments, and luxury spa services.',
        address: '88, MG Road, Indiranagar',
        city: 'bangalore',
        state: 'Karnataka',
        pincode: '560038',
        phone: '9876543212',
        email: 'aura@glitzly.com',
        coverImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
        category: 'women',
        rating: 4.9,
        totalReviews: 312,
        openTime: '09:00',
        closeTime: '20:00',
        daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        facilities: ['AC', 'WiFi', 'Parking', 'Card Payment', 'Refreshments'],
      },
      {
        owner: owners[3]._id,
        name: 'Royal Cuts & Spa',
        description: 'Experience royalty at Hyderabad\'s premium unisex salon. We blend traditional techniques with modern styling for a unique grooming experience.',
        address: '23, Jubilee Hills, Road No. 36',
        city: 'hyderabad',
        state: 'Telangana',
        pincode: '500033',
        phone: '9876543213',
        email: 'royalcuts@glitzly.com',
        coverImage: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80',
        category: 'unisex',
        rating: 4.5,
        totalReviews: 156,
        openTime: '09:30',
        closeTime: '21:00',
        daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        facilities: ['AC', 'WiFi', 'Parking'],
      },
      {
        owner: owners[4]._id,
        name: 'Zen Spa & Salon',
        description: 'Pune\'s holistic beauty and wellness destination. From aromatherapy massages to trendy haircuts, find your zen with us.',
        address: '7, Koregaon Park Lane 5',
        city: 'pune',
        state: 'Maharashtra',
        pincode: '411001',
        phone: '9876543214',
        email: 'zen@glitzly.com',
        coverImage: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800&q=80',
        category: 'unisex',
        rating: 4.7,
        totalReviews: 203,
        openTime: '08:00',
        closeTime: '22:00',
        daysOpen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        facilities: ['AC', 'WiFi', 'Parking', 'Card Payment', 'Locker Room'],
      },
      {
        owner: owners[5]._id,
        name: 'Chennai Style Studio',
        description: 'South India\'s finest styling destination. Traditional and contemporary beauty services with expert professionals.',
        address: '56, Anna Nagar, 2nd Avenue',
        city: 'chennai',
        state: 'Tamil Nadu',
        pincode: '600040',
        phone: '9876543215',
        email: 'chennai@glitzly.com',
        coverImage: 'https://images.unsplash.com/photo-1633681122956-4a89c397f4fd?w=800&q=80',
        category: 'unisex',
        rating: 4.4,
        totalReviews: 145,
        openTime: '09:00',
        closeTime: '21:00',
        daysOpen: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        facilities: ['AC', 'WiFi', 'Card Payment'],
      },
    ]);

    console.log('💈 Created salons');

    // Create services for each salon
    const serviceTemplates = [
      // Hair Services
      { name: 'Haircut & Styling', category: 'Hair', price: 500, duration: 45, gender: 'unisex', description: 'Professional haircut with wash and blow dry' },
      { name: 'Hair Coloring', category: 'Hair', price: 2500, duration: 120, gender: 'unisex', description: 'Full hair color with premium products' },
      { name: 'Hair Spa Treatment', category: 'Hair', price: 1500, duration: 60, gender: 'unisex', description: 'Deep conditioning hair spa for silky smooth hair' },
      { name: 'Keratin Treatment', category: 'Hair', price: 5000, duration: 180, gender: 'unisex', description: 'Professional keratin smoothening treatment' },
      { name: 'Highlights / Balayage', category: 'Hair', price: 3500, duration: 150, gender: 'unisex', description: 'Trendy highlights or balayage coloring' },
      // Skin Services
      { name: 'Classic Facial', category: 'Facial', price: 800, duration: 45, gender: 'unisex', description: 'Deep cleansing facial for glowing skin' },
      { name: 'Gold Facial', category: 'Facial', price: 1800, duration: 60, gender: 'women', description: 'Luxurious gold facial for radiant skin' },
      { name: 'Anti-Aging Facial', category: 'Facial', price: 2500, duration: 75, gender: 'unisex', description: 'Advanced anti-aging treatment' },
      // Beard & Men
      { name: 'Beard Trim & Shape', category: 'Beard', price: 300, duration: 20, gender: 'men', description: 'Professional beard grooming and shaping' },
      { name: 'Royal Shave', category: 'Beard', price: 400, duration: 30, gender: 'men', description: 'Hot towel royal shave experience' },
      // Spa & Massage
      { name: 'Full Body Massage', category: 'Massage', price: 2000, duration: 60, gender: 'unisex', description: 'Relaxing full body massage therapy' },
      { name: 'Head & Shoulder Massage', category: 'Massage', price: 500, duration: 30, gender: 'unisex', description: 'Stress relief head massage' },
      { name: 'Aromatherapy Massage', category: 'Massage', price: 3000, duration: 90, gender: 'unisex', description: 'Premium aromatherapy massage session' },
      // Nails
      { name: 'Manicure', category: 'Nails', price: 600, duration: 30, gender: 'women', description: 'Classic manicure with nail art' },
      { name: 'Pedicure', category: 'Nails', price: 700, duration: 40, gender: 'women', description: 'Relaxing pedicure with foot massage' },
      // Makeup
      { name: 'Party Makeup', category: 'Makeup', price: 3000, duration: 60, gender: 'women', description: 'Glamorous party makeup look' },
      { name: 'Bridal Makeup', category: 'Makeup', price: 15000, duration: 180, gender: 'women', description: 'Complete bridal makeup package' },
      // Waxing
      { name: 'Full Arms Waxing', category: 'Waxing', price: 400, duration: 30, gender: 'women', description: 'Smooth waxing for full arms' },
      { name: 'Full Legs Waxing', category: 'Waxing', price: 600, duration: 40, gender: 'women', description: 'Smooth waxing for full legs' },
    ];

    for (const salon of salons) {
      const salonServices = serviceTemplates
        .filter(s => {
          if (salon.category === 'men') return s.gender === 'men' || s.gender === 'unisex';
          if (salon.category === 'women') return s.gender === 'women' || s.gender === 'unisex';
          return true;
        })
        .map(s => ({
          ...s,
          salon: salon._id,
          price: s.price + Math.floor(Math.random() * 300) - 100, // slight price variation
        }));

      await Service.create(salonServices);
    }

    console.log('💅 Created services');
    console.log('\n✅ Seed data created successfully!');
    console.log('\n📧 Test Accounts:');
    console.log('   Customer: customer@glitzly.com / password123');
    console.log('   Owner:    priya@glitzly.com / password123');
    console.log('   Owner:    rahul@glitzly.com / password123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
