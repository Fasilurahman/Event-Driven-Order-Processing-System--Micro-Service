export interface OrderCreatedEvent {
  eventType: 'OrderCreated';
  orderId: string;
  userId: string;
  items: { itemId: string; quantity: number }[];
  timestamp: number;
}

export interface InventoryReservedEvent {
  eventType: 'InventoryReserved';
  orderId: string;
  items: { itemId: string; quantity: number }[];
  timestamp: number;
}

export interface InventoryFailedEvent {
  eventType: 'InventoryFailed';
  orderId: string;
  reason: string;
  timestamp: number;
}

export interface PaymentCompletedEvent {
  eventType: 'PaymentCompleted';
  orderId: string;
  timestamp: number;
}

export interface PaymentFailedEvent {
  eventType: 'PaymentFailed';
  orderId: string;
  reason: string;
  timestamp: number;
}

export type Event =
  | OrderCreatedEvent
  | InventoryReservedEvent
  | InventoryFailedEvent
  | PaymentCompletedEvent
  | PaymentFailedEvent;