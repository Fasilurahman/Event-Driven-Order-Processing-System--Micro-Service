import { InventoryStore } from './inventoryStore';
import { subscribeToEvents } from './eventHandler';
import dotenv from 'dotenv';

dotenv.config();

export async function start() {
  console.log("Inventory Service starting...");
  const store = new InventoryStore();
  await store.connect();
  subscribeToEvents(store);

  console.log('Inventory Service running');
}

start().catch((error) => {
  console.error(`Inventory Service failed to start: ${error}`);
  process.exit(1);
});