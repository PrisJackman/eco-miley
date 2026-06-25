export interface Product {
  id: number;
  name: string;
  quantity: number;  // Esto corresponde a "stock" en tu backend
  price?: number;
  sku?: string;
}

export interface CreateOrderRequest {
  productId: number;
  quantity: number;
  customerEmail?: string;
}

export interface OrderResponse {
  id: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  message: string;
}

export interface HealthStatus {
  status: 'UP' | 'DOWN';
  components?: {
    [key: string]: { status: string };
  };
}

export interface ServiceHealth {
  name: string;
  status: 'UP' | 'DOWN';
  url: string;
  responseTime?: number;
}

export interface StockFilter {
  status: 'ALL' | 'IN_STOCK' | 'OUT_OF_STOCK';
}