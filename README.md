# Donation Platform - Complete Lifecycle Management

A comprehensive donation platform built with Next.js, React, and MongoDB. Users can donate food, clothes, or money with full category-specific detail collection. Admins review and approve/reject donations with automated email notifications at every stage.

## Core Features

### User Donation System
- **Three Donation Types**: Food, Clothes, and Money with category-specific fields
- **Food Donations**: Type (veg/non-veg/mixed), items list, quantity, preparation status, expiry date
- **Clothes Donations**: Types, condition (new/like-new/good/fair), sizes, quantity, seasonal info
- **Money Donations**: Amount, payment method, purpose, recurring donation options
- **Donor Information**: Name, email, phone, address, city, pincode
- **Anonymous Donations**: Option to hide donor details
- **Personal Messages**: Add custom messages with donations
- **Success Confirmation**: Immediate feedback with pending review status

### Donation Lifecycle Management
- **Status Tracking**: pending → approved/rejected
- **Automatic Email Notifications**:
  - Confirmation email when donation submitted (pending status)
  - Approval email with donation details when approved
  - Rejection email with admin feedback when declined
- **Admin Review Dashboard**: Dedicated interface for reviewing donations
- **Admin Notes**: Add feedback when approving or rejecting donations

### Admin Features
- **Comprehensive Dashboard** - View all donations with full category-specific details
- **Donation Management** - Approve/reject donations with status tracking
- **Email Notifications** - Automatic emails sent on status changes via EmailJS
- **Real-Time Statistics** - Donations count by type, approval rates
- **Visual Analytics** - Charts showing donation distribution
- **Filter & Search** - Filter donations by type for easier management
- **Secure Login** - Admin authentication with bcrypt hashing

### Technical Features
- **Fully Typed** - TypeScript throughout for type safety
- **Validation** - Zod schemas for form and API validation
- **Database** - MongoDB with Mongoose ODM
- **API Routes** - RESTful API endpoints for donations and auth
- **Component Library** - shadcn/ui components with Tailwind CSS
- **Form Handling** - React Hook Form with Zod resolver
- **Notifications** - Sonner toast notifications
- **Environment Management** - Secure env variable handling

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- MongoDB Atlas account
- EmailJS account for email notifications

### Installation

1. **Install dependencies**
```bash
pnpm install
```

2. **Set up environment variables**
Create `.env.local` file with:
```env
MONGODB_URI=mongodb+srv://root:<password>@cluster0-jjbdh.mongodb.net/test?retryWrites=true
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

3. **Setup EmailJS**
- Create account at [EmailJS](https://www.emailjs.com/)
- Create Gmail or custom email service
- Create email template with variables: `to_email`, `to_name`, `donation_type`, `status`, `admin_note`, `donation_id`, `status_message`
- Copy Service ID, Template ID, and Public Key to `.env.local`

4. **Run development server**
```bash
pnpm dev
```

Visit `http://localhost:3000`

## Donation Flow & Usage

### User Donation Process
1. **Select Type**: Choose Food, Clothes, or Money donation
2. **Fill Details**: Enter category-specific information
   - **Food**: Type, items, quantity, prep status, expiry
   - **Clothes**: Types, condition, sizes, quantity
   - **Money**: Amount, payment method, purpose, recurring option
3. **Donor Info**: Enter name, email, phone, address, city, pincode
4. **Submit**: Submit donation request
5. **Confirmation**: Receive confirmation email with pending status
6. **Review**: Admin reviews donation within 24-48 hours
7. **Status Update**: Receive approval/rejection email with feedback
8. **Processing**: Approved donations are processed

### Admin Dashboard
1. Visit `/admin` or `http://localhost:3000/admin`
2. **Demo Credentials**:
   - Email: `demo@donate.app`
   - Password: `demo123456`
3. **Dashboard Features**:
   - View all donations with full category-specific details
   - Filter by donation type (Food/Clothes/Money)
   - **Approve** donations - sends approval email to donor
   - **Reject** donations - sends rejection email with notes
   - View donor contact information
   - See donation statistics and charts
   - Track pending vs processed donations

## Project Structure

```
donation-platform/
├── app/
│   ├── api/
│   │   ├── donations/     # Donation API endpoints
│   │   └── auth/          # Admin authentication
│   ├── (admin)/           # Admin routes group
│   │   ├── page.tsx       # Admin login
│   │   └── dashboard/     # Dashboard
│   ├── donate/            # Donation page
│   ├── success/           # Success page
│   ├── layout.tsx         # Root layout with providers
│   ├── globals.css        # Global styles & theme
│   └── page.tsx           # Home page
├── components/
│   ├── header.tsx         # Navigation header
│   ├── footer.tsx         # Footer
│   ├── donation-form.tsx  # Donation form component
│   ├── category-card.tsx  # Category card component
│   └── ui/                # shadcn/ui components
├── lib/
│   ├── db.ts              # MongoDB connection
│   ├── models.ts          # Mongoose models
│   └── schemas.ts         # Zod validation schemas
├── scripts/
│   └── seed.js            # Database seeding script
└── package.json
```

## API Documentation

### POST /api/donations
Create a new donation request

**Food Donation Request Body:**
```json
{
  "donationType": "food",
  "donorName": "John Doe",
  "donorEmail": "john@example.com",
  "donorPhone": "9876543210",
  "donorAddress": "123 Main St",
  "donorCity": "Mumbai",
  "donorPincode": "400001",
  "message": "Optional message",
  "anonymous": false,
  "foodDetails": {
    "foodType": "veg",
    "items": ["rice", "dal", "vegetables"],
    "quantity": 10,
    "quantityUnit": "kg",
    "preparationStatus": "cooked",
    "expiryDate": "2024-03-25T10:00:00Z",
    "specialInstructions": "Keep refrigerated"
  }
}
```

**Clothes Donation Request Body:**
```json
{
  "donationType": "clothes",
  "donorName": "Jane Doe",
  "donorEmail": "jane@example.com",
  "donorPhone": "9876543210",
  "clothesDetails": {
    "clothesType": ["shirts", "pants", "jackets"],
    "condition": "good",
    "sizes": ["M", "L", "XL"],
    "quantity": 15,
    "seasonal": "winter"
  }
}
```

**Money Donation Request Body:**
```json
{
  "donationType": "money",
  "donorName": "Mark Smith",
  "donorEmail": "mark@example.com",
  "donorPhone": "9876543210",
  "moneyDetails": {
    "amount": 1000,
    "paymentMethod": "credit_card",
    "purpose": "Education support",
    "isRecurring": true,
    "recurringFrequency": "monthly"
  }
}
```

**Response:**
```json
{
  "message": "Donation created successfully",
  "id": "507f1f77bcf86cd799439011"
}
```
Confirmation email automatically sent to donor.

### GET /api/donations
Fetch donations with filtering and pagination

**Query Parameters:**
- `donationType` - Filter by type (food/clothes/money/all)
- `limit` - Results per page (default: 10)
- `skip` - Pagination offset (default: 0)

**Example:** `/api/donations?donationType=food&limit=20&skip=0`

**Response:**
```json
{
  "donations": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "donationType": "food",
      "donorName": "John Doe",
      "donorEmail": "john@example.com",
      "status": "pending",
      "foodDetails": {...},
      "createdAt": "2024-03-24T10:00:00Z"
    }
  ],
  "total": 42,
  "limit": 10,
  "skip": 0
}
```

### PATCH /api/donations/[id]/status
Update donation status (admin approval/rejection)

**Request Body:**
```json
{
  "status": "approved",
  "adminNote": "Verified and ready for processing"
}
```

**Response:**
```json
{
  "message": "Donation status updated successfully",
  "donation": {...}
}
```
Status update email automatically sent to donor.

### POST /api/auth
Admin authentication

**Login Request:**
```json
{
  "action": "login",
  "email": "demo@donate.app",
  "password": "demo123456"
}
```

**Response:**
```json
{
  "message": "Login successful"
}
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://root:pass@cluster0.mongodb.net/test?retryWrites=true` |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service identifier | `service_abc123def456` |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS email template ID | `template_xyz789` |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public API key | `public_key_abc123xyz` |

**Note:** `NEXT_PUBLIC_` prefixed variables are exposed to the client-side

## Deployment

### Deploy to Vercel

1. **Push to GitHub** - Commit and push your code
2. **Connect Repository** - Import project from GitHub to Vercel
3. **Add Environment Variables** - In Vercel Settings → Environment Variables:
   - `MONGODB_URI`
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
4. **Deploy** - Click Deploy button

**Note:** All `NEXT_PUBLIC_` variables must be added (they're client-side safe)

The application is optimized for Vercel with:
- Automatic API route optimization
- Built-in analytics integration
- Edge-ready architecture
- Database connection pooling support

## Email Notification System

The platform uses **EmailJS** for automated email notifications:

### Email Types
1. **Donation Confirmation** - Sent when donation is submitted
   - Status: Under Review
   - Expected review: 24-48 hours
   - Donation ID included

2. **Approval Email** - Sent when donation is approved
   - Status: Approved ✓
   - All donation details included
   - Next steps information

3. **Rejection Email** - Sent when donation is rejected
   - Status: Rejected ✗
   - Admin feedback included
   - Instructions for resubmission

### EmailJS Setup
1. Create account at https://www.emailjs.com/
2. Set up Gmail or custom email service
3. Create template with these variables:
   - `to_email` - Donor email address
   - `to_name` - Donor name
   - `donation_type` - Type of donation
   - `status` - Approval status
   - `admin_note` - Admin feedback
   - `donation_id` - Unique ID
   - `status_message` - Detailed status message

4. Copy IDs to `.env.local`

## Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js 16 API Routes
- **Database**: MongoDB + Mongoose ODM
- **Authentication**: bcryptjs password hashing
- **Forms**: React Hook Form + Zod validation
- **Components**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS v4 with custom theme
- **Charts**: Recharts for analytics
- **Icons**: Lucide React
- **Email**: EmailJS for notifications
- **Notifications**: Sonner toast notifications

## Features Roadmap

- [x] Email notifications for donors (EmailJS)
- [x] Donation lifecycle with status tracking
- [x] Category-specific donation details
- [x] Admin approval/rejection system
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] PDF receipts and certificates
- [ ] Impact metrics and progress tracking
- [ ] Donor profiles and history
- [ ] Multi-language support
- [ ] SMS notifications
- [ ] Social sharing features
- [ ] Scheduled donations
- [ ] Monthly impact reports

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## Security

- Passwords are hashed with bcryptjs (10 salt rounds)
- All API endpoints validate input with Zod
- Environment variables are kept in .env.local
- MongoDB credentials are never exposed
- CORS and security headers are configured

## Performance

- Server-side rendering for optimal SEO
- Image optimization with Next.js Image
- CSS-in-JS with Tailwind CSS
- Database connection pooling
- Efficient queries with Mongoose

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Database Schema

### Donation Collection
```javascript
{
  _id: ObjectId,
  donationType: "food" | "clothes" | "money",
  
  // Donor Information
  donorName: String,
  donorEmail: String,
  donorPhone: String,
  donorAddress: String,
  donorCity: String,
  donorPincode: String,
  
  // Donation Details
  message: String,
  anonymous: Boolean,
  
  // Status Management
  status: "pending" | "approved" | "rejected",
  adminNote: String,
  reviewedAt: Date,
  reviewedBy: String,
  
  // Category-Specific Details
  foodDetails: {
    foodType: "veg" | "non-veg" | "mixed",
    items: [String],
    quantity: Number,
    quantityUnit: String,
    preparationStatus: "raw" | "cooked" | "packaged",
    expiryDate: Date,
    specialInstructions: String
  },
  
  clothesDetails: {
    clothesType: [String],
    condition: "new" | "like-new" | "good" | "fair",
    sizes: [String],
    quantity: Number,
    seasonal: String,
    specialInstructions: String
  },
  
  moneyDetails: {
    amount: Number,
    paymentMethod: "credit_card" | "debit_card" | "upi" | "bank_transfer",
    purpose: String,
    isRecurring: Boolean,
    recurringFrequency: "monthly" | "quarterly" | "yearly"
  },
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date
}
```

### Admin User Collection (for future use)
```javascript
{
  _id: ObjectId,
  email: String,
  passwordHash: String,
  createdAt: Date
}
```

## Troubleshooting

### Email Not Sending
- Verify EmailJS credentials in `.env.local`
- Check EmailJS dashboard for service/template status
- Check browser console for client-side errors
- Verify email template variables match API payload

### Database Connection Failed
- Verify MongoDB URI is correct
- Check whitelist IP in MongoDB Atlas
- Ensure database name exists
- Verify network access is enabled

### Donations Not Appearing
- Check MongoDB is connected (console logs)
- Verify donation was created successfully
- Check browser network tab for API responses
- Clear browser cache if needed

### Admin Login Issues
- Use demo credentials: `demo@donate.app` / `demo123456`
- Check cookies are enabled
- Clear browser cache and try again
- Verify `/api/auth` endpoint is working

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the API documentation
3. Verify all environment variables are set
4. Check MongoDB connection in console logs
5. Test EmailJS credentials independently

## Acknowledgments

Built with modern technologies:
- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [MongoDB](https://www.mongodb.com/)
- [EmailJS](https://www.emailjs.com/)
- [Mongoose](https://mongoosejs.com/)
- [Zod](https://zod.dev/)
