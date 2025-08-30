import Redis from 'ioredis';

const REDIS_URL = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
const publisher = new Redis(REDIS_URL);
const subscriber = new Redis(REDIS_URL);

type Subscriber = (event: any) => void;

export class PubSub {
  private handlers: { [eventType: string]: Subscriber[] } = {};

  constructor() {
    // Log Redis connection status
    publisher.on('connect', () => console.log('PubSub: Publisher connected to Redis'));
    publisher.on('error', (err) => console.error('PubSub: Publisher Redis error:', err));
    subscriber.on('connect', () => console.log('PubSub: Subscriber connected to Redis'));
    subscriber.on('error', (err) => console.error('PubSub: Subscriber Redis error:', err));

    subscriber.on('message', (channel, message) => {
      try {
        const event = JSON.parse(message);
        console.log(`PubSub: Received event on channel ${channel}:`, event);
        const callbacks = this.handlers[channel] || [];
        callbacks.forEach((cb) => cb(event));
      } catch (err) {
        console.error(`PubSub: Error parsing message on channel ${channel}:`, err);
      }
    });
  }

  async publish(event: any): Promise<void> {
    try {
      await publisher.publish(event.eventType, JSON.stringify(event));
      console.log(`PubSub: Published ${event.eventType}:`, event);
    } catch (err) {
      console.error(`PubSub: Error publishing ${event.eventType}:`, err);
    }
  }

  async subscribe(eventType: string, callback: Subscriber): Promise<void> {
    if (!this.handlers[eventType]) {
      this.handlers[eventType] = [];
      await subscriber.subscribe(eventType);
      console.log(`PubSub: Subscribed to channel ${eventType}`);
    }
    this.handlers[eventType].push(callback);
    console.log(`PubSub: ${this.handlers[eventType].length} subscribers for ${eventType}`);
  }
}

export const pubsub = new PubSub();