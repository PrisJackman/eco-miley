import React, { useState } from 'react';
import { useProducts } from '../../hooks/useProducts';
import { CreateOrderModal } from '../Orders/CreateOrderModal';
import { Package, Search } from 'lucide-react';
import type { StockFilter } from '../../types';

export const ProductList: React.FC = () => {
  const [filter, setFilter] = useState<StockFilter>({ status: 'ALL' });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<{ id: number; name: string; quantity: number } | null>(null);
  const { products, loading } = useProducts(filter);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStockStatus = (quantity: number) => {
    if (quantity === 0) return { text: 'OUT_OF_STOCK', color: 'text-red-400', bg: 'bg-red-500/10' };
    if (quantity < 10) return { text: 'LOW_STOCK', color: 'text-yellow-400', bg: 'bg-yellow-500/10' };
    return { text: 'IN_STOCK', color: 'text-green-400', bg: 'bg-green-500/10' };
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-blue-400" />
          <h2 className="text-xl font-bold text-white">Inventory Catalog</h2>
        </div>
        <div className="text-xs text-gray-400">// FILTRAR POR NOMBRE</div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Ej. Pack, Laptop..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter({ status: 'ALL' })}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
            filter.status === 'ALL' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          ALL
        </button>
        <button
          onClick={() => setFilter({ status: 'IN_STOCK' })}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
            filter.status === 'IN_STOCK' 
              ? 'bg-green-600 text-white' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          IN_STOCK
        </button>
        <button
          onClick={() => setFilter({ status: 'OUT_OF_STOCK' })}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
            filter.status === 'OUT_OF_STOCK' 
              ? 'bg-red-600 text-white' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          OUT_OF_STOCK
        </button>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse bg-gray-700/50 rounded-lg p-4">
              <div className="h-4 bg-gray-600 rounded w-1/4 mb-2"></div>
              <div className="h-3 bg-gray-600 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProducts.map((product) => {
            const stock = getStockStatus(product.quantity);
            return (
              <div
                key={product.id}
                className="bg-gray-900 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-mono text-gray-500">UUID / ID: {product.id}</span>
                      <span className={`text-xs px-2 py-1 rounded font-mono ${stock.bg} ${stock.color}`}>
                        {stock.text}
                      </span>
                    </div>
                    <h3 className="text-white font-semibold">{product.name}</h3>
                    <p className="text-2xl font-bold text-blue-400 mt-2">QTY: {product.quantity}</p>
                  </div>
                  <button
                    onClick={() => setSelectedProduct({
                      id: product.id,
                      name: product.name,
                      quantity: product.quantity
                    })}
                    disabled={product.quantity === 0}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      product.quantity > 0
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    EXECUTE_ORDER →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedProduct && (
        <CreateOrderModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onSuccess={() => {
            setSelectedProduct(null);
            window.location.reload();
          }}
        />
      )}
    </div>
  );
};