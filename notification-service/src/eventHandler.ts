import { pubsub } from '../../shared/pubsub';
import { PaymentCompletedEvent, PaymentFailedEvent } from '../../shared/eventSchemas';
import { NotificationStore } from './notificationStore';
import { Notification } from './types';

export function subscribeToEvents(store: NotificationStore): void {
  pubsub.subscribe('PaymentCompleted', async (event: PaymentCompletedEvent) => {
    console.log(`Notification Service: Received PaymentCompleted for order ${event.orderId}`);
    const notification: Notification = {
      orderId: event.orderId,
      message: `Order ${event.orderId}: Payment successful`,
      status: 'success',
      timestamp: Date.now(),
    };
    await store.recordNotification(notification);
    console.log(`Notification Service: Sent notification: ${notification.message}`);
  });

  pubsub.subscribe('PaymentFailed', async (event: PaymentFailedEvent) => {
    console.log(`Notification Service: Received PaymentFailed for order ${event.orderId}`);
    const notification: Notification = {
      orderId: event.orderId,
      message: `Order ${event.orderId}: Payment failed - ${event.reason}`,
      status: 'failed',
      timestamp: Date.now(),
    };
    await store.recordNotification(notification);
    console.log(`Notification Service: Sent notification: ${notification.message}`);
  });
}