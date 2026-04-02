import { NextRequest, NextResponse } from 'next/server';
import { clearAuthToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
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