import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Lead, Provider } from '@/lib/models';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id: providerId } = await params;

    // Get provider
    const provider = await Provider.findOne({ providerId });
    
    // If provider not found, return mock data for demo
    if (!provider) {
      return NextResponse.json({
        provider: {
          providerId,
          name: `Provider ${providerId.toUpperCase()}`,
          quota: 10,
          assignedCount: 0,
          _id: providerId,
        },
        leads: [],
        totalLeads: 0,
      });
    }

    // Get leads assigned to this provider
    const leads = await Lead.find({
      assignedProviderIds: providerId,
    }).sort({ createdAt: -1 });

    return NextResponse.json({
      provider: provider.toObject(),
      leads,
      totalLeads: leads.length,
    });
  } catch (error: any) {
    console.error('Error fetching provider leads:', error.message);
    // Return mock data on connection error
    const { id: providerId } = await params;
    return NextResponse.json({
      provider: {
        providerId,
        name: `Provider ${providerId}`,
        quota: 10,
        assignedCount: 0,
        _id: providerId,
      },
      leads: [],
      totalLeads: 0,
    });
  }
}
