
import { pubsub } from '../../shared/pubsub';
import { OrderCreatedEvent } from '../../shared/eventSchemas';
import { OrderStore } from './orderStore';
import { EventType } from '../../shared/events';

export function publishOrderCreated(orderId: string, userId: string, items: { itemId: string; quantity: number }[]): void {
  const event: OrderCreatedEvent = {
    eventType: EventType.OrderCreated,  
    orderId,
    userId,
    items,
    timestamp: Date.now(),
  };

  console.log(`Order Service: Published OrderCreated for order ${orderId}`);
  pubsub.publish(event);
}

export function subscribeToEvents(store: OrderStore): void {
  pubsub.subscribe(EventType.InventoryFailed, async (event: any) => {
    console.log(`Order Service: Received InventoryFailed for order ${event.orderId}`);
    await store.updateOrderStatus(event.orderId, 'failed');
  });

  pubsub.subscribe(EventType.PaymentFailed, async (event: any) => {
    console.log(`Order Service: Received PaymentFailed for order ${event.orderId}`);
    await store.updateOrderStatus(event.orderId, 'failed');
  });

  pubsub.subscribe(EventType.PaymentCompleted, async (event: any) => {
    console.log(`Order Service: Received PaymentCompleted for order ${event.orderId}`);
    await store.updateOrderStatus(event.orderId, 'payment_completed');
  });
}
