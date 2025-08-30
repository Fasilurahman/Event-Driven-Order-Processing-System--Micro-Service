import { MongoClient, Collection } from 'mongodb';
import { InventoryItem } from './types';

export class InventoryStore {
  private collection: Collection<InventoryItem> | null = null;

  async connect(): Promise<void> {
    const client = new MongoClient(process.env.MONGO_URI || 'mongodb://localhost:27017');
    console.log('Connecting to MongoDB...');
    await client.connect();
    const db = client.db('inventory-service');

    console.log('Connected to MongoDB');
    this.collection = db.collection<InventoryItem>('inventory');
    // Initialize some sample inventory for testing
    await this.initializeInventory();
  }

  private async initializeInventory(): Promise<void> {
    if (!this.collection) throw new Error('Database not connected');
    const count = await this.collection.countDocuments();
    if (count === 0) {
      await this.collection.insertMany([
        { itemId: 'item1', quantity: 10 },
        { itemId: 'item2', quantity: 5 },
      ]);
      console.log('Inventory Service: Initialized sample inventory');
    }
  }

  async checkAndReserveItems(items: { itemId: string; quantity: number }[]): Promise<{ success: boolean; reason?: string }> {
    if (!this.collection) throw new Error('Database not connected');

    for (const { itemId, quantity } of items) {
      const item = await this.collection.findOne({ itemId });
      if (!item) {
        return { success: false, reason: `Item ${itemId} not found` };
      }
      if (item.quantity < quantity) {
        return { success: false, reason: `Insufficient stock for item ${itemId}` };
      }
    }

    // Reserve items by updating quantities
    for (const { itemId, quantity } of items) {
      await this.collection.updateOne({ itemId }, { $inc: { quantity: -quantity } });
    }

    return { success: true };
  }
}