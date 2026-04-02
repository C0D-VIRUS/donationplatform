import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Donation } from '@/lib/models';
import { donationStatusUpdateSchema } from '@/lib/schemas';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = donationStatusUpdateSchema.parse(body);

    // Connect to database
    await connectDB();

    // Check if donation exists
    const donation = await Donation.findById(params.id);
    if (!donation) {
      return NextResponse.json(
        { error: 'Donation not found' },
        { status: 404 }
      );
    }

    // Prevent double updates
    if (donation.status !== 'pending') {
      return NextResponse.json(
        { error: 'Donation has already been reviewed' },
        { status: 400 }
      );
    }

    // Update donation
    donation.status = validatedData.status;
    donation.adminNote = validatedData.adminNote;
    donation.reviewedAt = new Date();
    donation.reviewedBy = 'admin';

    await donation.save();

    // Send email notification using EmailJS
    try {
      if (typeof window === 'undefined') {
        // Server-side: use fetch to call EmailJS API
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_id: process.env.EMAILJS_SERVICE_ID,
            template_id: process.env.EMAILJS_TEMPLATE_ID,
            user_id: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
            template_params: {
              to_email: donation.donorEmail,
              to_name: donation.donorName,
              donation_type: donation.donationType.charAt(0).toUpperCase() + donation.donationType.slice(1),
              status: validatedData.status === 'approved' ? 'Approved ✓' : 'Rejected ✗',
              admin_note: validatedData.adminNote || 'Thank you for your donation request.',
              donation_id: donation._id.toString(),
              status_message: validatedData.status === 'approved'
                ? 'Your donation has been approved and will be processed soon.'
                : 'Unfortunately, your donation request has been declined. Please check the note below.',
            },
          }),
        });

        if (!response.ok) {
          console.warn('[v0] EmailJS API returned non-200 status:', response.status);
        }
      }
    } catch (emailError: any) {
      console.error('[v0] Email sending failed:', emailError);
      // Don't fail the API if email fails
    }

    return NextResponse.json({
      message: 'Donation status updated successfully',
      donation,
    });
  } catch (error: any) {
    console.error('Status update error:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to update donation status' },
      { status: 500 }
    );
  }
}
