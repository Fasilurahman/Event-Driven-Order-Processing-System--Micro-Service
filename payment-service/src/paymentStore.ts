import { MongoClient, Collection } from 'mongodb';
import { Payment } from './types';

export class PaymentStore {
  private collection: Collection<Payment> | null = null;

  async connect(): Promise<void> {
    const client = new MongoClient(process.env.MONGO_URI || 'mongodb://localhost:27017');
    await client.connect();
    console.log('Connected to MongoDB');
    const db = client.db('payment-service');
    console.log('Connected to payment-service database');
    this.collection = db.collection<Payment>('payments');
  }

  async recordPayment(payment: Payment): Promise<void> {
    console.log('Recording payment');
    if (!this.collection) throw new Error('Database not connected');
    await this.collection.insertOne(payment);
  }
}