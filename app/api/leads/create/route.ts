import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { allocateLead } from '@/lib/allocation';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { customerName, customerPhone, city, serviceId, description } = body;

    // Validate input
    if (!customerName || !customerPhone || !city || !serviceId || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const result = await allocateLead({
      customerPhone,
      serviceId,
      customerName,
      city,
      description,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    if (error.message.includes('Duplicate')) {
      return NextResponse.json(
        { error: 'Duplicate lead: same phone number and service' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
