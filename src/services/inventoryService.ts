import { api } from './api';
import type { Product } from '../types';

// Adaptador para convertir tu Product entity al formato que espera el frontend
const adaptProduct = (product: any): Product => {
    return {
        id: product.id,
        name: product.name,
        quantity: product.stock,  // Tu entity usa "stock", no "quantity"
        price: product.price,
        sku: product.sku
    };
};

export const inventoryService = {
    // Obtener todos los productos - Usando el endpoint correcto
    async getProducts(): Promise<Product[]> {
        try {
            // Tu endpoint es GET /api/inventory (sin /products)
            const response = await api.get('/api/inventory');
            
            if (response.data && Array.isArray(response.data)) {
                // Adaptar los productos al formato del frontend
                return response.data.map(adaptProduct);
            }
            return [];
        } catch (error) {
            console.error('Error fetching products:', error);
            throw error;
        }
    },

    // Obtener producto por ID
    async getProductById(id: number): Promise<Product> {
        try {
            // Tu endpoint es GET /api/inventory/{id}
            const response = await api.get(`/api/inventory/${id}`);
            return adaptProduct(response.data);
        } catch (error) {
            console.error(`Error fetching product ${id}:`, error);
            throw error;
        }
    },

    // Actualizar stock - Necesitas crear este endpoint en el backend
    async updateStock(productId: number, quantity: number): Promise<void> {
        try {
            // Si tienes un endpoint para actualizar stock, usa el PATCH que mencionaste
            await api.patch(`/api/inventory/${productId}/stock`, { quantity });
        } catch (error) {
            console.error('Error updating stock:', error);
            throw error;
        }
    }
};