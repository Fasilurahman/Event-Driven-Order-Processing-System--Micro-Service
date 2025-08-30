import { NotificationStore } from './notificationStore';
import { subscribeToEvents } from './eventHandler';
import dotenv from 'dotenv';

dotenv.config();

export async function start() {
  const store = new NotificationStore();
  await store.connect();
  subscribeToEvents(store);

  console.log('Notification Service running');
}

start().catch((error) => {
  console.error(`Notification Service failed to start: ${error}`);
  process.exit(1);
});