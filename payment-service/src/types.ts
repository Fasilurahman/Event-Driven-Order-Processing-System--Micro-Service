export interface Payment {
  orderId: string;
  status: 'completed' | 'failed';
  reason?: string;
  timestamp: number;
}