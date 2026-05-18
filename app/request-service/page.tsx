'use client';

import { useState } from 'react';

export default function RequestService() {
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    city: '',
    serviceId: 's1',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/leads/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit request');
      }

      setSuccess(true);
      setMessage(`✅ Lead created successfully! Assigned to ${data.assignedProviders.length} providers.`);
      setFormData({
        customerName: '',
        customerPhone: '',
        city: '',
        serviceId: 's1',
        description: '',
      });
      setTimeout(() => setSuccess(false), 5000);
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
        <h1 className="text-4xl font-bold mb-8">Request Service</h1>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow">
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Full Name *</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your full name"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Phone Number *</label>
            <input
              type="tel"
              name="customerPhone"
              value={formData.customerPhone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your phone number"
            />
            <p className="text-xs text-gray-500 mt-1">⚠️ Cannot create duplicate leads for same phone + service</p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your city"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Service Type *</label>
            <select
              name="serviceId"
              value={formData.serviceId}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="s1">Service 1</option>
              <option value="s2">Service 2</option>
              <option value="s3">Service 3</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Describe what you need..."
            ></textarea>
          </div>

          {message && (
            <div className={`mb-6 p-4 rounded-lg ${success ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {loading ? '⏳ Submitting...' : '📤 Submit Request'}
          </button>
        </form>

        <div className="mt-12 bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-bold mb-4">📋 Service Details</h3>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold">Service 1</p>
              <p className="text-gray-600">Mandatory: Provider 1 | Pool: Providers 2, 3, 4</p>
            </div>
            <div>
              <p className="font-semibold">Service 2</p>
              <p className="text-gray-600">Mandatory: Provider 5 | Pool: Providers 6, 7, 8</p>
            </div>
            <div>
              <p className="font-semibold">Service 3</p>
              <p className="text-gray-600">Mandatory: Providers 1, 4 | Pool: Providers 2, 3, 5, 6, 7, 8</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
