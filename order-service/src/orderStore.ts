import { MongoClient, Collection } from 'mongodb';
import { Order } from './types';

export class OrderStore {
  private collection: Collection<Order> | null = null;

  async connect(): Promise<void> {
    const client = new MongoClient(process.env.MONGO_URI || 'mongodb://localhost:27017');
    console.log('Connecting to MongoDB...');
    await client.connect();
    console.log('Connected to MongoDB');
    const db = client.db('order-service');
    this.collection = db.collection<Order>('orders');
  }

  async createOrder(order: Order): Promise<void> {
    if (!this.collection) throw new Error('Database not connected');
    await this.collection.insertOne(order);
  }

  async getOrder(orderId: string): Promise<Order | null> {
    if (!this.collection) throw new Error('Database not connected');
    return this.collection.findOne({ orderId });
  }

  async updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
    if (!this.collection) throw new Error('Database not connected');
    await this.collection.updateOne({ orderId }, { $set: { status } });
  }
}