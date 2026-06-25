import { api } from './api';
import type { ServiceHealth } from '../types';

export const healthService = {
  async checkGatewayHealth(): Promise<ServiceHealth> {
    const startTime = Date.now();
    try {
      const response = await api.get('/actuator/health');
      const responseTime = Date.now() - startTime;
      
      return {
        name: 'api-gateway',
        status: response.data.status === 'UP' ? 'UP' : 'DOWN',
        url: 'http://localhost:8080',
        responseTime
      };
    } catch (error) {
      return {
        name: 'api-gateway',
        status: 'DOWN',
        url: 'http://localhost:8080',
        responseTime: Date.now() - startTime
      };
    }
  },

  async checkInventoryHealth(): Promise<ServiceHealth> {
    const startTime = Date.now();
    try {
      const response = await api.get('/api/inventory/actuator/health');
      const responseTime = Date.now() - startTime;
      
      return {
        name: 'inventory-service',
        status: response.data.status === 'UP' ? 'UP' : 'DOWN',
        url: 'http://localhost:8081',
        responseTime
      };
    } catch (error) {
      return {
        name: 'inventory-service',
        status: 'DOWN',
        url: 'http://localhost:8081',
        responseTime: Date.now() - startTime
      };
    }
  },

  async checkOrderHealth(): Promise<ServiceHealth> {
    const startTime = Date.now();
    try {
      const response = await api.get('/api/orders/actuator/health');
      const responseTime = Date.now() - startTime;
      
      return {
        name: 'order-service',
        status: response.data.status === 'UP' ? 'UP' : 'DOWN',
        url: 'http://localhost:8082',
        responseTime
      };
    } catch (error) {
      return {
        name: 'order-service',
        status: 'DOWN',
        url: 'http://localhost:8082',
        responseTime: Date.now() - startTime
      };
    }
  },

  async getAllHealthStatus() {
    const [gateway, inventory, order] = await Promise.all([
      this.checkGatewayHealth(),
      this.checkInventoryHealth(),
      this.checkOrderHealth()
    ]);
    
    return { gateway, inventory, order };
  }
};