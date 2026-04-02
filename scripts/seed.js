const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/donation-platform';

const donationSchema = new mongoose.Schema(
  {
    amount: Number,
    category: String,
    donorName: String,
    donorEmail: String,
    message: String,
    anonymous: Boolean,
  },
  { timestamps: true }
);

const adminSchema = new mongoose.Schema(
  {
    email: String,
    password: String,
  },
  { timestamps: true }
);

const Donation = mongoose.model('Donation', donationSchema);
const Admin = mongoose.model('Admin', adminSchema);

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Donation.deleteMany({});
    await Admin.deleteMany({});
    console.log('Cleared existing data');

    // Create demo admin
    const hashedPassword = await bcryptjs.hash('demo123456', 10);
    await Admin.create({
      email: 'demo@donate.app',
      password: hashedPassword,
    });
    console.log('Created demo admin: demo@donate.app / demo123456');

    // Create demo donations
    const donations = [
      {
        amount: 100,
        category: 'education',
        donorName: 'John Smith',
        donorEmail: 'john@example.com',
        message: 'Supporting education is important for our future',
        anonymous: false,
      },
      {
        amount: 250,
        category: 'healthcare',
        donorName: 'Sarah Johnson',
        donorEmail: 'sarah@example.com',
        message: 'Please use this for medical research',
        anonymous: false,
      },
      {
        amount: 150,
        category: 'environment',
        donorName: 'Mike Davis',
        donorEmail: 'mike@example.com',
        message: 'Climate change is real, let\'s act now',
        anonymous: false,
      },
      {
        amount: 500,
        category: 'education',
        donorName: 'Anonymous',
        donorEmail: 'anon@example.com',
        message: null,
        anonymous: true,
      },
      {
        amount: 75,
        category: 'healthcare',
        donorName: 'Emily Brown',
        donorEmail: 'emily@example.com',
        message: 'For better healthcare access',
        anonymous: false,
      },
      {
        amount: 200,
        category: 'environment',
        donorName: 'James Wilson',
        donorEmail: 'james@example.com',
        message: 'Protect our forests and oceans',
        anonymous: false,
      },
    ];

    await Donation.insertMany(donations);
    console.log(`Created ${donations.length} demo donations`);

    console.log('\nSeed data created successfully!');
    console.log('Admin credentials: demo@donate.app / demo123456');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
