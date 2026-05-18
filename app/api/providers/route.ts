import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Provider } from '@/lib/models';

export async function GET() {
  try {
    await connectDB();
    const providers = await Provider.find().sort({ providerId: 1 });
    
    // If no providers, return mock data for demo
    if (providers.length === 0) {
      const mockProviders = [
        { providerId: 'p1', name: 'Provider 1', quota: 10, assignedCount: 0 },
        { providerId: 'p2', name: 'Provider 2', quota: 10, assignedCount: 0 },
        { providerId: 'p3', name: 'Provider 3', quota: 10, assignedCount: 0 },
        { providerId: 'p4', name: 'Provider 4', quota: 10, assignedCount: 0 },
        { providerId: 'p5', name: 'Provider 5', quota: 10, assignedCount: 0 },
        { providerId: 'p6', name: 'Provider 6', quota: 10, assignedCount: 0 },
        { providerId: 'p7', name: 'Provider 7', quota: 10, assignedCount: 0 },
        { providerId: 'p8', name: 'Provider 8', quota: 10, assignedCount: 0 },
      ];
      return NextResponse.json(mockProviders);
    }
    
    return NextResponse.json(providers);
  } catch (error: any) {
    console.error('Error fetching providers:', error.message);
    // Return mock data on connection error for demo
    const mockProviders = [
      { providerId: 'p1', name: 'Provider 1', quota: 10, assignedCount: 0, _id: '1' },
      { providerId: 'p2', name: 'Provider 2', quota: 10, assignedCount: 0, _id: '2' },
      { providerId: 'p3', name: 'Provider 3', quota: 10, assignedCount: 0, _id: '3' },
      { providerId: 'p4', name: 'Provider 4', quota: 10, assignedCount: 0, _id: '4' },
      { providerId: 'p5', name: 'Provider 5', quota: 10, assignedCount: 0, _id: '5' },
      { providerId: 'p6', name: 'Provider 6', quota: 10, assignedCount: 0, _id: '6' },
      { providerId: 'p7', name: 'Provider 7', quota: 10, assignedCount: 0, _id: '7' },
      { providerId: 'p8', name: 'Provider 8', quota: 10, assignedCount: 0, _id: '8' },
    ];
    return NextResponse.json(mockProviders);
  }
}
