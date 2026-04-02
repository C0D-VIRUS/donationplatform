import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Admin } from '@/lib/models';
import { getCurrentAdmin } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    // Check if user is authenticated
    const currentAdmin = await getCurrentAdmin();
    if (!currentAdmin) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    await connectDB();

    // Get all admins (excluding password)
    const admins = await Admin.find({}, '-password').sort({ createdAt: -1 });

    return NextResponse.json({ admins });
  } catch (error: any) {
    console.error('Get admins error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch admins' },
      { status: 500 }
    );
  }
}