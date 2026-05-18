import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { allocateLead } from '@/lib/allocation';

// Mock data for test lead generation
const MOCK_LEADS = [
  { name: 'Alice Johnson', phone: '1001001001', city: 'New York', description: 'Need service' },
  { name: 'Bob Smith', phone: '1001001002', city: 'Los Angeles', description: 'Service inquiry' },
  { name: 'Charlie Brown', phone: '1001001003', city: 'Chicago', description: 'Looking for help' },
  { name: 'Diana Prince', phone: '1001001004', city: 'Houston', description: 'Interested in service' },
  { name: 'Evan Miller', phone: '1001001005', city: 'Phoenix', description: 'Need assistance' },
  { name: 'Fiona Green', phone: '1001001006', city: 'Philadelphia', description: 'Service request' },
  { name: 'George King', phone: '1001001007', city: 'San Antonio', description: 'Inquiry' },
  { name: 'Hannah White', phone: '1001001008', city: 'San Diego', description: 'Need help' },
  { name: 'Ivan Black', phone: '1001001009', city: 'Dallas', description: 'Service needed' },
  { name: 'Julia Roberts', phone: '1001001010', city: 'San Jose', description: 'Request' },
];

const SERVICES = ['s1', 's2', 's3'];

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const results: any[] = [];
    const errors: any[] = [];

    // Generate 10 test leads with random service types
    for (let i = 0; i < MOCK_LEADS.length; i++) {
      const mockLead = MOCK_LEADS[i];
      const serviceId = SERVICES[Math.floor(Math.random() * SERVICES.length)];

      try {
        const result = await allocateLead({
          customerName: mockLead.name,
          customerPhone: mockLead.phone,
          city: mockLead.city,
          serviceId,
          description: mockLead.description,
        });
        results.push(result);
      } catch (error: any) {
        errors.push({
          phone: mockLead.phone,
          error: error.message,
        });
      }
    }

    return NextResponse.json({
      success: true,
      generatedLeads: results.length,
      errors,
      message: `Generated ${results.length} leads with ${errors.length} errors`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
