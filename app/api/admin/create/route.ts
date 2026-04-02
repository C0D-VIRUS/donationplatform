import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Admin } from '@/lib/models';
import { adminRegisterSchema } from '@/lib/schemas';
import { hashPassword } from '@/lib/hash';
import { getCurrentAdmin } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    // Check if user is authenticated
    const currentAdmin = await getCurrentAdmin();
    if (!currentAdmin) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validatedData = adminRegisterSchema.parse(body);

    await connectDB();

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: validatedData.email });
    if (existingAdmin) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(validatedData.password);

    // Create new admin
    const admin = new Admin({
      email: validatedData.email,
      password: hashedPassword,
    });

    await admin.save();

    return NextResponse.json(
      {
        message: 'Admin created successfully',
        admin: {
          id: admin._id,
          email: admin.email,
          createdAt: admin.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Create admin error:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create admin' },
      { status: 500 }
    );
  }
}