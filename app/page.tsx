'use client';

export default function Home() {
  return (
    <main className="flex-1">
      <div className="max-w-7xl mx-auto p-8 text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to Prowider</h1>
        <p className="text-xl text-gray-600 mb-8">
          Fair and efficient lead distribution system
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <a
            href="/request-service"
            className="bg-blue-50 border-2 border-blue-200 p-8 rounded-lg hover:border-blue-400 transition"
          >
            <div className="text-4xl mb-4">📝</div>
            <h2 className="text-2xl font-bold mb-2">Request Service</h2>
            <p className="text-gray-600">
              Submit a service enquiry and get assigned to the best providers
            </p>
          </a>

          <a
            href="/dashboard"
            className="bg-green-50 border-2 border-green-200 p-8 rounded-lg hover:border-green-400 transition"
          >
            <div className="text-4xl mb-4">📊</div>
            <h2 className="text-2xl font-bold mb-2">Provider Dashboard</h2>
            <p className="text-gray-600">
              View assigned leads and manage your quota
            </p>
          </a>

          <a
            href="/test-tools"
            className="bg-purple-50 border-2 border-purple-200 p-8 rounded-lg hover:border-purple-400 transition"
          >
            <div className="text-4xl mb-4">🔧</div>
            <h2 className="text-2xl font-bold mb-2">Test Tools</h2>
            <p className="text-gray-600">
              Simulate webhooks and generate test data
            </p>
          </a>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-lg">
          <h3 className="text-2xl font-bold mb-4">How It Works</h3>
          <ol className="text-left max-w-2xl mx-auto space-y-3">
            <li className="flex items-start">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                1
              </span>
              <span>Customer submits a service request</span>
            </li>
            <li className="flex items-start">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                2
              </span>
              <span>System assigns to mandatory providers first</span>
            </li>
            <li className="flex items-start">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                3
              </span>
              <span>Remaining slots filled fairly using round-robin</span>
            </li>
            <li className="flex items-start">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                4
              </span>
              <span>Providers see leads in real-time dashboard</span>
            </li>
          </ol>
        </div>
      </div>
    </main>
  );
}
