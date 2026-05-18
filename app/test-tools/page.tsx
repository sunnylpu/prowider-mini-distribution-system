'use client';

import { useState } from 'react';

export default function TestTools() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [providerId, setProviderId] = useState('p1');

  const handleGenerateLeads = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/test-tools/generate-leads', {
        method: 'POST',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate leads');
      }

      setSuccess(true);
      setMessage(
        `✅ Generated ${data.generatedLeads} leads successfully! (${data.errors.length} errors)`
      );
    } catch (error: any) {
      setSuccess(false);
      setMessage(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleResetQuota = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/webhook/reset-quota', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ providerId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to reset quota');
      }

      setSuccess(true);
      setMessage(
        `✅ Quota reset for ${data.provider.name}! New quota: ${data.provider.quota}`
      );
    } catch (error: any) {
      setSuccess(false);
      setMessage(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-1">
      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-8">🔧 Test Tools</h1>

        <div className="space-y-6">
          {/* Generate Leads */}
          <div className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">📝 Generate Test Leads</h2>
            <p className="text-gray-600 mb-6">
              Creates 10 test leads with different services and customers. Use this to test
              concurrent lead allocation and fair distribution.
            </p>
            <button
              onClick={handleGenerateLeads}
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 transition"
            >
              {loading ? '⏳ Generating...' : '🚀 Generate 10 Leads'}
            </button>
          </div>

          {/* Reset Quota */}
          <div className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">💰 Reset Provider Quota</h2>
            <p className="text-gray-600 mb-6">
              Simulates a payment webhook. Resets provider quota to 10. Calling multiple times is
              safe (idempotent).
            </p>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Select Provider</label>
              <select
                value={providerId}
                onChange={e => setProviderId(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              >
                {['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'].map(p => (
                  <option key={p} value={p}>
                    {p.toUpperCase()} (Provider {p.substring(1)})
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleResetQuota}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {loading ? '⏳ Processing...' : '💳 Reset Quota (Webhook)'}
            </button>
          </div>

          {/* Message */}
          {message && (
            <div
              className={`p-4 rounded-lg ${
                success ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
              }`}
            >
              {message}
            </div>
          )}

          {/* Info */}
          <div className="bg-yellow-50 border-2 border-yellow-200 p-6 rounded-lg">
            <h3 className="font-bold mb-3">⚠️ Important Notes</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Generate leads tests concurrent allocation</li>
              <li>✓ Reset quota demonstrates webhook idempotency</li>
              <li>✓ Safe to call multiple times</li>
              <li>✓ Check dashboard to see real-time updates</li>
              <li>✓ All operations are persisted in MongoDB</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
