
import { pubsub } from '../../shared/pubsub';
import { InventoryReservedEvent, PaymentCompletedEvent, PaymentFailedEvent } from '../../shared/eventSchemas';
import { PaymentStore } from './paymentStore';
import { Payment } from './types';

export function subscribeToEvents(store: PaymentStore): void {
  pubsub.subscribe('InventoryReserved', async (event: InventoryReservedEvent) => {
    console.log(`Payment Service: Received InventoryReserved for order ${event.orderId}`);

    // Simulate payment processing (70% success rate)
    const isSuccess = Math.random() < 0.7;

    const payment: Payment = {
      orderId: event.orderId,
      status: isSuccess ? 'completed' : 'failed',
      reason: isSuccess ? undefined : 'Payment declined',
      timestamp: Date.now(),
    };

    await store.recordPayment(payment);

    if (isSuccess) {
      const completedEvent: PaymentCompletedEvent = {
        eventType: 'PaymentCompleted',
        orderId: event.orderId,
        timestamp: Date.now(),
      };
      pubsub.publish(completedEvent);
      console.log(`Payment Service: Published PaymentCompleted for order ${event.orderId}`);
    } else {
      const failedEvent: PaymentFailedEvent = {
        eventType: 'PaymentFailed',
        orderId: event.orderId,
        reason: payment.reason || 'Unknown error',
        timestamp: Date.now(),
      };
      pubsub.publish(failedEvent);
      console.log(`Payment Service: Published PaymentFailed for order ${event.orderId}: ${payment.reason}`);
    }
  });
}