import { PaymentStore } from './paymentStore';
import { subscribeToEvents } from './eventHandler';
import dotenv from 'dotenv';

dotenv.config();

export async function start() {
  const store = new PaymentStore();
  await store.connect();
  subscribeToEvents(store);

  console.log('Payment Service running');
}

start().catch((error) => {
  console.error(`Payment Service failed to start: ${error}`);
  process.exit(1);
});