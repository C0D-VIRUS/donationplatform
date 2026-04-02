# Quick Start Guide - Donation Platform

Get the donation platform running in 5 minutes.

## Prerequisites
- Node.js 18+
- pnpm (or npm)
- MongoDB Atlas account
- EmailJS account

## Step 1: Setup Environment Variables (2 min)

Create `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://root:<password>@cluster0-jjbdh.mongodb.net/test?retryWrites=true

# EmailJS (get from EmailJS dashboard)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc123def456
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xyz789
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=public_key_abc123xyz
```

**Where to get these values:**

1. **MONGODB_URI**: MongoDB Atlas → Cluster → Connect → Connection String
2. **EmailJS IDs**: EmailJS Dashboard → Account Settings → API Keys and IDs

## Step 2: Install Dependencies (1 min)

```bash
pnpm install
```

## Step 3: Run Development Server (1 min)

```bash
pnpm dev
```

Server starts at `http://localhost:3000`

## Step 4: Test the Platform (1 min)

### User Flow
1. Visit `http://localhost:3000`
2. Click "Start Donating"
3. Select donation type (Food/Clothes/Money)
4. Fill out category-specific fields
5. Submit donation
6. Check email for confirmation

### Admin Flow
1. Visit `http://localhost:3000/admin`
2. Login with:
   - Email: `demo@donate.app`
   - Password: `demo123456`
3. View pending donations
4. Approve or reject donations
5. Add notes if rejecting
6. Check email for status update

## Common Tasks

### Create Food Donation
```
Type: Food
Items: Rice, Dal, Vegetables
Quantity: 10 kg
Status: Cooked
Expiry: Tomorrow
```

### Create Clothes Donation
```
Type: Clothes
Items: Shirts, Pants, Jackets
Condition: Good
Sizes: M, L, XL
Quantity: 15 pieces
```

### Create Money Donation
```
Type: Money
Amount: 1000
Method: Credit Card
Purpose: Education Support
Recurring: Monthly
```

### Approve a Donation
1. Go to Admin Dashboard
2. Find pending donation
3. Click "Approve" button
4. Optionally add note
5. Email sent to donor automatically

### Reject a Donation
1. Go to Admin Dashboard
2. Find pending donation
3. Click "Reject" button
4. Add feedback in note field
5. Email sent to donor automatically

## Troubleshooting

### "MONGODB_URI is not set"
- Check `.env.local` file exists
- Verify connection string is correct
- Check MongoDB Atlas whitelist includes your IP

### "Email not sending"
- Verify EmailJS credentials in `.env.local`
- Check EmailJS template is configured
- Open browser console for errors
- Verify service/template IDs match

### "Admin login fails"
- Clear browser cache
- Verify cookies are enabled
- Use demo credentials exactly: `demo@donate.app` / `demo123456`

### "Form validation errors"
- Fill all required fields (red asterisk *)
- For arrays (items, sizes), press Enter to add
- Phone must be 10+ digits
- Email must be valid format

## Key URLs

- **Home**: `http://localhost:3000`
- **Donate**: `http://localhost:3000/donate`
- **Success**: `http://localhost:3000/success`
- **Admin Login**: `http://localhost:3000/admin`
- **Admin Dashboard**: `http://localhost:3000/admin/dashboard`

## API Endpoints

```
POST   /api/donations              # Create donation
GET    /api/donations              # Get donations
PATCH  /api/donations/[id]/status  # Update status
POST   /api/auth                   # Login/Register
```

## Database Collections

### donations
```javascript
{
  _id: ObjectId,
  donationType: "food|clothes|money",
  donorName: string,
  donorEmail: string,
  status: "pending|approved|rejected",
  // category-specific fields...
  createdAt: Date
}
```

## Email Variables in Template

When setting up EmailJS template, use these variables:

```
{{to_name}}           // Donor name
{{to_email}}          // Donor email
{{donation_type}}     // Food/Clothes/Money
{{status}}            // Pending/Approved/Rejected
{{admin_note}}        // Admin feedback
{{donation_id}}       // Unique ID
{{status_message}}    // Detailed explanation
```

## Features

✅ Food donations (veg/non-veg, cooked/raw, expiry)
✅ Clothes donations (condition, sizes, quantity)
✅ Money donations (amount, recurring, method)
✅ Donation status tracking (pending/approved/rejected)
✅ Admin approval system
✅ Automated email notifications
✅ Admin dashboard with analytics
✅ Dark/light mode
✅ Responsive design
✅ Form validation
✅ Error handling

## Next Steps

1. **Customize Branding**
   - Update colors in `app/globals.css`
   - Change logo in `components/header.tsx`
   - Update texts in `app/page.tsx`

2. **Add More Donation Types**
   - Edit `lib/schemas.ts` to add types
   - Update `lib/models.ts` schemas
   - Modify `components/donation-form.tsx`

3. **Deploy to Vercel**
   - Push code to GitHub
   - Import repo in Vercel
   - Add environment variables
   - Deploy

4. **Setup Custom Domain**
   - Add domain in Vercel dashboard
   - Update DNS records
   - Configure SSL

## Commands

```bash
# Development
pnpm dev              # Start dev server

# Production
pnpm build            # Build for production
pnpm start            # Start production server

# Linting
pnpm lint             # Run eslint

# Database
node scripts/seed.js  # Seed demo data (if available)
```

## Demo Credentials

```
Admin Email: demo@donate.app
Admin Password: demo123456
```

## Support

- Check README.md for full documentation
- Review IMPLEMENTATION.md for technical details
- Check environment variables are set correctly
- Verify MongoDB and EmailJS accounts are active

## Deployment Checklist

- [ ] All environment variables set
- [ ] MongoDB connection working
- [ ] EmailJS account configured
- [ ] Admin login works
- [ ] Donations can be created
- [ ] Emails sending successfully
- [ ] Dark mode working
- [ ] Mobile responsive
- [ ] Admin dashboard functional
- [ ] Status updates working

---

**You're all set! Start the dev server and begin testing.** 🚀
