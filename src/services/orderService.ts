import { api } from './api';
import type { CreateOrderRequest, OrderResponse } from '../types';

export const orderService = {
  async createOrder(orderData: CreateOrderRequest): Promise<OrderResponse> {
    try {
      const response = await api.post('/api/orders', orderData);
      return response.data;
    } catch (error: any) {
      console.error('Error creating order:', error);
      throw new Error(error.response?.data?.message || 'Failed to create order');
    }
  },

  async getOrderStatus(orderId: string): Promise<OrderResponse> {
    try {
      const response = await api.get(`/api/orders/${orderId}/status`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order status:', error);
      throw error;
    }
  }
};