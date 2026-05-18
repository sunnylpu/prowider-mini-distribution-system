import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Provider, ProcessedWebhook } from '@/lib/models';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { providerId } = body;

    if (!providerId) {
      return NextResponse.json(
        { error: 'providerId is required' },
        { status: 400 }
      );
    }

    // Generate webhook ID for idempotency
    const webhookId = crypto.randomUUID();

    // Check if webhook was already processed
    const existingWebhook = await ProcessedWebhook.findOne({
      webhookId,
    });

    if (existingWebhook) {
      return NextResponse.json(
        { message: 'Webhook already processed', idempotent: true },
        { status: 200 }
      );
    }

    // Reset provider quota
    const provider = await Provider.findOneAndUpdate(
      { providerId },
      {
        quota: 10,
        assignedCount: 0,
        lastAssignedAt: null,
      },
      { new: true }
    );

    if (!provider) {
      return NextResponse.json(
        { error: 'Provider not found' },
        { status: 404 }
      );
    }

    // Mark webhook as processed
    await ProcessedWebhook.create({ webhookId });

    return NextResponse.json({
      success: true,
      provider: provider.toObject(),
      message: 'Quota reset successfully',
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
