import { pubsub } from '../../shared/pubsub';
import { OrderCreatedEvent, InventoryReservedEvent, InventoryFailedEvent } from '../../shared/eventSchemas';

import { EventType } from '../../shared/events';
import { InventoryStore } from'../src/inventoryStore';  

export function subscribeToEvents(store: InventoryStore): void {
  console.log('Inventory Service: Subscribing to OrderCreated events');
  pubsub.subscribe(EventType.OrderCreated, async (event: OrderCreatedEvent) => {
    console.log(`Inventory Service: Received OrderCreated for order ${event.orderId}`);
    
    const { success, reason } = await store.checkAndReserveItems(event.items);

    if (success) {
      const reservedEvent: InventoryReservedEvent = {
        eventType: 'InventoryReserved', 
        orderId: event.orderId,
        items: event.items,
        timestamp: Date.now(),
      };
      console.log(`Inventory Service: Published InventoryReserved for order ${event.orderId}`);
      pubsub.publish(reservedEvent);
    } else {
      const failedEvent: InventoryFailedEvent = {
        eventType: 'InventoryFailed',
        orderId: event.orderId,
        reason: reason || 'Unknown error',
        timestamp: Date.now(),
      };
      console.log(`Inventory Service: Published InventoryFailed for order ${event.orderId}: ${reason}`);
      pubsub.publish(failedEvent);
    }
  });
}