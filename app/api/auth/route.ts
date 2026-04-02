// app/api/auth/route.ts

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Admin } from '@/lib/models';
import { adminLoginSchema, adminRegisterSchema } from '@/lib/schemas';
import { hashPassword, verifyPassword } from '@/lib/hash';
import { generateToken, setAuthToken, clearAuthToken, getCurrentAdmin } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    await connectDB();

    if (action === 'register') {
      const validatedData = adminRegisterSchema.parse({
        email: body.email,
        password: body.password,
        confirmPassword: body.confirmPassword,
      });

      const existingAdmin = await Admin.findOne({ email: validatedData.email });
      if (existingAdmin) {
        return NextResponse.json(
          { error: 'Email already registered' },
          { status: 400 }
        );
      }

      const hashedPassword = await hashPassword(validatedData.password);

      const admin = new Admin({
        email: validatedData.email,
        password: hashedPassword,
      });

      await admin.save();

      return NextResponse.json(
        { message: 'Registration successful' },
        { status: 201 }
      );
    }

    if (action === 'login') {
      const validatedData = adminLoginSchema.parse(body);

      const admin = await Admin.findOne({ email: validatedData.email });
      if (!admin) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        );
      }

      const passwordMatch = await verifyPassword(
        validatedData.password,
        admin.password
      );

      if (!passwordMatch) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        );
      }

      const token = generateToken({
        adminId: admin._id.toString(),
        email: admin.email,
      });

      await setAuthToken(token);

      return NextResponse.json(
        { message: 'Login successful' },
        { status: 200 }
      );
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    console.error('Auth error:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await clearAuthToken();
    return NextResponse.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();

    if (!admin) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    return NextResponse.json({ admin });
  } catch (error) {
    console.error('Get admin error:', error);
    return NextResponse.json(
      { error: 'Failed to get admin info' },
      { status: 500 }
    );
  }
}