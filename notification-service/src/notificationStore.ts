import { MongoClient, Collection } from 'mongodb';
import { Notification } from './types';

export class NotificationStore {
  private collection: Collection<Notification> | null = null;

  async connect(): Promise<void> {
    const client = new MongoClient(process.env.MONGO_URI || 'mongodb://localhost:27017');
    console.log('Connecting to MongoDB...');
    await client.connect();
    console.log('Connected to MongoDB');
    const db = client.db('notification-service');
    this.collection = db.collection<Notification>('notifications');
  }

  async recordNotification(notification: Notification): Promise<void> {
    if (!this.collection) throw new Error('Database not connected');
    await this.collection.insertOne(notification);
  }
}