import { Lead, Provider, AllocationState, IProvider } from './models';

const SERVICES: Record<string, { id: string; name: string }> = {
  s1: { id: 's1', name: 'Service 1' },
  s2: { id: 's2', name: 'Service 2' },
  s3: { id: 's3', name: 'Service 3' },
};

const PROVIDERS_DATA: Record<string, { id: string; name: string }> = {
  p1: { id: 'p1', name: 'Provider 1' },
  p2: { id: 'p2', name: 'Provider 2' },
  p3: { id: 'p3', name: 'Provider 3' },
  p4: { id: 'p4', name: 'Provider 4' },
  p5: { id: 'p5', name: 'Provider 5' },
  p6: { id: 'p6', name: 'Provider 6' },
  p7: { id: 'p7', name: 'Provider 7' },
  p8: { id: 'p8', name: 'Provider 8' },
};

const POOLS: Record<string, string[]> = {
  s1: ['p2', 'p3', 'p4'],
  s2: ['p6', 'p7', 'p8'],
  s3: ['p2', 'p3', 'p5', 'p6', 'p7', 'p8'],
};

const MANDATORY: Record<string, string[]> = {
  s1: ['p1'],
  s2: ['p5'],
  s3: ['p1', 'p4'],
};

/**
 * Allocate lead to providers using fair round-robin distribution
 * Ensures mandatory providers are included and remaining slots are filled fairly
 */
export async function allocateLead(
  leadData: {
    customerPhone: string;
    serviceId: string;
    customerName: string;
    city: string;
    description: string;
  }
) {
  const leadId = `${leadData.customerPhone}_${leadData.serviceId}`;

  try {
    // 1. Check for duplicate lead
    const existingLead = await Lead.findOne({
      customerPhone: leadData.customerPhone,
      serviceId: leadData.serviceId,
    });

    if (existingLead) {
      throw new Error('Duplicate lead: same phone number and service');
    }

    // 2. Get all providers and their current quotas
    const providers = await Provider.find();
    const providersMap = Object.fromEntries(
      providers.map((p) => [p.providerId, p.toObject()])
    );

    // 3. Get allocation state for this service
    let allocState = await AllocationState.findOne({ serviceId: leadData.serviceId });
    if (!allocState) {
      allocState = await AllocationState.create({
        serviceId: leadData.serviceId,
        index: 0,
      });
    }

    const selectedProviderIds: string[] = [];
    const pool = POOLS[leadData.serviceId] || [];
    const mandatory = MANDATORY[leadData.serviceId] || [];

    // 4. Add mandatory providers if they have quota
    for (const providerId of mandatory) {
      const provider = providersMap[providerId];
      if (provider && provider.quota > 0) {
        selectedProviderIds.push(providerId);
      }
    }

    // 5. Fill remaining slots using round-robin
    let index = allocState.index;
    let poolAttempts = 0;

    while (selectedProviderIds.length < 3 && poolAttempts < pool.length) {
      const providerId = pool[index % pool.length];
      const provider = providersMap[providerId];

      // Ensure provider isn't already selected and has quota
      if (!selectedProviderIds.includes(providerId) && provider && provider.quota > 0) {
        selectedProviderIds.push(providerId);
      }

      index++;
      poolAttempts++;
    }

    // 6. Update allocation state for next rotation
    await AllocationState.updateOne(
      { serviceId: leadData.serviceId },
      { index: index % pool.length }
    );

    // 7. Create lead
    const lead = await Lead.create({
      leadId,
      customerName: leadData.customerName,
      customerPhone: leadData.customerPhone,
      city: leadData.city,
      serviceId: leadData.serviceId,
      description: leadData.description,
      assignedProviderIds: selectedProviderIds,
    });

    // 8. Update provider quotas and assigned counts
    for (const providerId of selectedProviderIds) {
      await Provider.updateOne(
        { providerId },
        {
          $inc: { quota: -1, assignedCount: 1 },
          lastAssignedAt: new Date(),
        }
      );
    }

    return {
      success: true,
      lead,
      assignedProviders: selectedProviderIds,
    };
  } catch (error: any) {
    throw new Error(`Lead allocation failed: ${error.message}`);
  }
}

/**
 * Seed initial data into database
 */
export async function seedDatabase() {
  try {
    // Check if already seeded
    const existingServices = await Lead.collection.countDocuments();
    if (existingServices > 0) {
      console.log('Database already seeded');
      return;
    }

    console.log('Seeding database...');

    // Seed services
    for (const [key, service] of Object.entries(SERVICES)) {
      await Lead.collection.db.collection('services').insertOne(service);
    }

    // Seed providers
    for (const [key, providerData] of Object.entries(PROVIDERS_DATA)) {
      await Provider.create({
        providerId: providerData.id,
        name: providerData.name,
        quota: 10,
        assignedCount: 0,
      });
    }

    // Initialize allocation states
    for (const serviceId of Object.keys(SERVICES)) {
      await AllocationState.create({
        serviceId,
        index: 0,
      });
    }

    console.log('Database seeding completed');
  } catch (error: any) {
    console.error('Seeding error:', error.message);
  }
}
