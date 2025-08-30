import express from 'express';
import { OrderStore } from './orderStore';
import { createOrderRouter } from './api';
import { subscribeToEvents } from './eventHandler';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const store = new OrderStore();

export async function start() {
  await store.connect();
  subscribeToEvents(store);
  app.use(createOrderRouter(store));

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Order Service running on port ${port}`);
  });
}

start().catch((error) => {
  console.error(`Order Service failed to start: ${error}`);
  process.exit(1);
});