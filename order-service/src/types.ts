export interface Order {
  orderId: string;
  userId: string;
  items: { itemId: string; quantity: number }[];
  status: 'created' | 'inventory_reserved' | 'payment_completed' | 'failed';
  createdAt: number;
}

export interface CreateOrderRequest {
  userId: string;
  items: { itemId: string; quantity: number }[];
}