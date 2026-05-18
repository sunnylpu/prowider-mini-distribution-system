'use client';

import { useEffect, useState } from 'react';

interface Provider {
  _id: string;
  providerId: string;
  name: string;
  quota: number;
  assignedCount: number;
  lastAssignedAt?: string;
}

interface Lead {
  _id: string;
  leadId: string;
  customerName: string;
  customerPhone: string;
  city: string;
  serviceId: string;
  description: string;
  assignedProviderIds: string[];
  createdAt: string;
}

interface ProviderWithLeads extends Provider {
  leads: Lead[];
}

export default function Dashboard() {
  const [providers, setProviders] = useState<ProviderWithLeads[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Initialize database on first load
    const initDb = async () => {
      try {
        await fetch('/api/init', { method: 'POST' });
        setInitialized(true);
      } catch (error) {
        console.error('Init failed:', error);
      }
    };

    initDb();
  }, []);

  useEffect(() => {
    if (!initialized) return;

    const fetchData = async () => {
      try {
        const res = await fetch('/api/providers');
        const providersData = await res.json();

        // Fetch leads for each provider
        const providersWithLeads = await Promise.all(
          providersData.map(async (provider: Provider) => {
            const leadsRes = await fetch(`/api/providers/${provider.providerId}/leads`);
            const leadsData = await leadsRes.json();
            return {
              ...provider,
              leads: leadsData.leads || [],
            };
          })
        );

        setProviders(providersWithLeads);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();

    // Polling for real-time updates every 2 seconds
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, [initialized]);

  if (loading) {
    return (
      <main className="flex-1">
        <div className="max-w-7xl mx-auto p-8 text-center">
          <p className="text-xl">⏳ Loading providers...</p>
        </div>
      </main>
    );
  }

  const selectedProviderData = selectedProvider
    ? providers.find(p => p.providerId === selectedProvider)
    : null;

  return (
    <main className="flex-1">
      <div className="max-w-7xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-8">Provider Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Provider List */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-bold mb-4">Providers</h2>
            <div className="space-y-2">
              {providers.map(provider => (
                <button
                  key={provider.providerId}
                  onClick={() => setSelectedProvider(provider.providerId)}
                  className={`w-full text-left p-4 rounded-lg transition ${
                    selectedProvider === provider.providerId
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <div className="font-semibold">{provider.name}</div>
                  <div className={`text-sm ${
                    selectedProvider === provider.providerId
                      ? 'text-blue-100'
                      : 'text-gray-600'
                  }`}>
                    Quota: {provider.quota}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Provider Details */}
          <div className="lg:col-span-3">
            {selectedProviderData ? (
              <div className="space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
                    <div className="text-gray-600 text-sm">Remaining Quota</div>
                    <div className="text-3xl font-bold text-green-600">
                      {selectedProviderData.quota}
                    </div>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                    <div className="text-gray-600 text-sm">Leads Assigned</div>
                    <div className="text-3xl font-bold text-blue-600">
                      {selectedProviderData.assignedCount}
                    </div>
                  </div>
                  <div className="bg-purple-50 p-6 rounded-lg border-2 border-purple-200">
                    <div className="text-gray-600 text-sm">Total Leads</div>
                    <div className="text-3xl font-bold text-purple-600">
                      {selectedProviderData.leads.length}
                    </div>
                  </div>
                </div>

                {/* Leads List */}
                <div>
                  <h3 className="text-lg font-bold mb-4">Assigned Leads</h3>
                  {selectedProviderData.leads.length > 0 ? (
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {selectedProviderData.leads.map(lead => (
                        <div
                          key={lead._id}
                          className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-semibold">{lead.customerName}</div>
                              <div className="text-sm text-gray-600">📱 {lead.customerPhone}</div>
                            </div>
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-xs font-semibold">
                              {lead.serviceId}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600 mb-2">
                            📍 {lead.city}
                          </div>
                          <div className="text-sm bg-gray-50 p-2 rounded">
                            {lead.description}
                          </div>
                          <div className="text-xs text-gray-500 mt-2">
                            {new Date(lead.createdAt).toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-gray-50 p-8 rounded-lg text-center text-gray-600">
                      No leads assigned yet
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 p-8 rounded-lg text-center text-gray-600">
                Select a provider to view details
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
