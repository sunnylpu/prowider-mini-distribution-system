import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Lead } from '@/lib/models';

export async function GET() {
  try {
    await connectDB();
    const leads = await Lead.find().sort({ createdAt: -1 });
    return NextResponse.json(leads);
  } catch (error: any) {
    console.error('Error fetching leads:', error.message);
    // Return empty array on connection error for demo
    return NextResponse.json([]);
  }
}
