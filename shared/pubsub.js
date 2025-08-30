"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pubsub = exports.PubSub = void 0;
class PubSub {
    constructor() {
        this.subscribers = {};
    }
    subscribe(eventType, callback) {
        if (!this.subscribers[eventType]) {
            this.subscribers[eventType] = [];
        }
        this.subscribers[eventType].push(callback);
    }
    publish(event) {
        console.log(`Publishing event: ${JSON.stringify(event)}`);
        const subscribers = this.subscribers[event.eventType] || [];
        subscribers.forEach((callback) => callback(event));
    }
}
exports.PubSub = PubSub;
exports.pubsub = new PubSub();
