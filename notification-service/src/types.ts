export interface Notification {
  orderId: string;
  message: string;
  status: 'success' | 'failed';
  timestamp: number;
}