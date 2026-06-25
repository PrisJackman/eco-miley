import React from 'react';
import { Toaster } from 'react-hot-toast';
import { HealthStatus } from './components/Dashboard/HealthStatus';
import { ProductList } from './components/Inventory/ProductList';

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Toaster position="top-right" />
      
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">SRE Control Center Store</h1>
              <p className="text-sm text-gray-400 mt-1">
                → Ecosistema Distribuido Sincronizado por Eventos
              </p>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500 font-mono">v1.0.0</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Products */}
          <div className="lg:col-span-2">
            <ProductList />
          </div>

          {/* Right Column - Telemetry */}
          <div className="lg:col-span-1">
            <HealthStatus />
          </div>
        </div>

        {/* Pipeline Info Footer */}
        <div className="mt-8 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
          <div className="text-sm">
            <div className="text-gray-400 font-mono mb-2">// PIPELINE DE DATOS ASÍNCRONOS</div>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="text-blue-400">UI → POST /orders (REST)</span>
              <span className="text-gray-600">→</span>
              <span className="text-yellow-400">Order-Service → Kafka Topic</span>
              <span className="text-gray-600">→</span>
              <span className="text-green-400">[orders] → Inventory-Service (Sustracción)</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;