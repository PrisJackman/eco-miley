import { useState, useEffect, useCallback } from 'react';
import { inventoryService } from '../services/inventoryService';
import type { Product, StockFilter } from '../types';
import toast from 'react-hot-toast';

export const useProducts = (filter: StockFilter = { status: 'ALL' }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await inventoryService.getProducts();
      
      // Aplicar filtro localmente
      let filteredData = data;
      if (filter.status === 'IN_STOCK') {
        filteredData = data.filter(p => p.quantity > 0);
      } else if (filter.status === 'OUT_OF_STOCK') {
        filteredData = data.filter(p => p.quantity === 0);
      }
      
      setProducts(filteredData);
    } catch (err) {
      const errorMessage = 'Error loading products';
      setError(errorMessage);
      toast.error(errorMessage);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchProducts();
    
    // Polling cada 5 segundos para actualizar stock
    const interval = setInterval(fetchProducts, 5000);
    return () => clearInterval(interval);
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
};