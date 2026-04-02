import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Donation } from '@/lib/models';
import { donationSchema } from '@/lib/schemas';
import { sendDonationStatusEmail } from '@/lib/email';
import { getConfirmationEmailTemplate } from '@/lib/email-templates';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate with Zod
    const validatedData = donationSchema.parse(body);

    // Ensure expiryDate is proper Date object
    if (validatedData.donationType === 'food' && validatedData.foodDetails?.expiryDate) {
      validatedData.foodDetails.expiryDate = new Date(validatedData.foodDetails.expiryDate);
    }

    // Connect to database
    await connectDB();

    // Create donation
    const donation = new Donation(validatedData);
    await donation.save();

    // Send confirmation email
    try {
      await sendDonationStatusEmail({
        to_email: validatedData.donorEmail,
        to_name: validatedData.donorName,
        donation_type: validatedData.donationType,
        status: 'pending',
        donation_id: donation._id.toString(),
      });
    } catch (emailError) {
      console.error('[v0] Failed to send confirmation email:', emailError);
      // Don't fail the donation creation if email fails
    }

    return NextResponse.json(
      { message: 'Donation created successfully', id: donation._id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Donation creation error:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create donation' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Connect to database
    await connectDB();

    // Get query parameters for filtering
    const { searchParams } = new URL(request.url);
    const donationType = searchParams.get('donationType');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = parseInt(searchParams.get('skip') || '0');

    // Build query
    const query: any = {};
    if (donationType && donationType !== 'all') {
      query.donationType = donationType;
    }

    // Fetch donations
    const donations = await Donation.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);

    const total = await Donation.countDocuments(query);

    return NextResponse.json({
      donations,
      total,
      limit,
      skip,
    });
  } catch (error: any) {
    console.error('Fetch donations error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch donations' },
      { status: 500 }
    );
  }
}
