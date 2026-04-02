import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Admin } from '@/lib/models';
import { adminLoginSchema, adminRegisterSchema } from '@/lib/schemas';
import bcryptjs from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const { action } = await request.json();
    const body = await request.json();
    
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

      const hashedPassword = await bcryptjs.hash(validatedData.password, 10);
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

      const passwordMatch = await bcryptjs.compare(validatedData.password, admin.password);
      if (!passwordMatch) {
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        );
      }

      // In production, create JWT token here
      return NextResponse.json(
        { message: 'Login successful', adminId: admin._id },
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
