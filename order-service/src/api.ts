import express from 'express';
import { OrderStore } from './orderStore';
import { publishOrderCreated } from './eventHandler';
import { CreateOrderRequest, Order } from './types';
import { v4 as uuidv4 } from 'uuid';

export function createOrderRouter(store: OrderStore): express.Router {
  const router = express.Router();

  // Create Order API
  router.post('/orders', async (req, res) => {
    const { userId, items }: CreateOrderRequest = req.body;

    // Validate input
    if (!userId || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Invalid input: userId and items are required' });
    }

    const order: Order = {
      orderId: uuidv4(),
      userId,
      items,
      status: 'created',
      createdAt: Date.now(),
    };

    try {
        console.log(order,'orderrr')
      await store.createOrder(order);
      publishOrderCreated(order.orderId, order.userId, order.items);
      console.log(`Order Service: Created order ${order.orderId}`);
      res.status(201).json({ orderId: order.orderId, status: order.status });
    } catch (error) {
      console.error(`Order Service: Error creating order: ${error}`);
      res.status(500).json({ error: 'Failed to create order' });
    }
  });


  router.get('/orders/:orderId', async (req, res) => {
    const { orderId } = req.params;

    try {
      const order = await store.getOrder(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json({ orderId: order.orderId, status: order.status });
    } catch (error) {
      console.error(`Order Service: Error fetching order ${orderId}: ${error}`);
      res.status(500).json({ error: 'Failed to fetch order' });
    }
  });

  return router;
}