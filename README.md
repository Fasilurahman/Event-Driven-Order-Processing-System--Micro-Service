Event-Driven Order Processing System

A microservices-based order processing system built with TypeScript, Node.js, MongoDB, and Redis. The system processes orders through four services: Order Service, Inventory Service, Payment Service, and Notification Service, communicating via Redis pub/sub.

Project Structure

Order Processing System/
├── order-service/        # Handles order creation and status updates
├── inventory-service/    # Manages inventory checks and reservations
├── payment-service/      # Processes payments
├── notification-service/ # Sends notifications
├── shared/              # Shared types and pub/sub logic
└── package.json         # Root project dependencies


Project Details

Services


    Order Service:
        Exposes REST API to create and query orders (POST /orders, GET /orders/:orderId).
        Publishes OrderCreated events.
        Subscribes to InventoryFailed, PaymentFailed, and PaymentCompleted events to update order status.


    Inventory Service:
        Subscribes to OrderCreated events.
        Checks and reserves inventory, publishing InventoryReserved or InventoryFailed events.
        Initializes sample inventory (item1: 10, item2: 5).



    Payment Service:
        Subscribes to InventoryReserved events.
        Processes payments, publishing PaymentCompleted or PaymentFailed events.



Notification Service:
        Subscribes to PaymentCompleted and PaymentFailed events.
        Logs notifications to MongoDB.

Shared Modules

        shared/pubsub.ts: Implements Redis-based pub/sub messaging.
        shared/eventSchemas.ts: Defines event interfaces (OrderCreatedEvent, etc.).
        shared/events.ts: Defines event types (EventType.OrderCreated, etc.).

Dependencies


Node.js: Express, MongoDB, ioredis, uuid, module-alias



Dev: TypeScript, nodemon, @types/*

Prerequisites

    Node.js: v18 or higher
    npm: v8 or higher
    MongoDB: Running locally on mongodb://localhost:27017
    Redis: Running locally on redis://127.0.0.1:6379
    TypeScript: Installed globally (npm install -g typescript)

Installation


Clone the Repository:

git clone https://github.com/Fasilurahman/Event-Driven-Order-Processing-System--Micro-Service.git
cd Event-Driven-Order-Processing-System--Micro-Service



Install Dependencies: Install dependencies for each service:

cd order-service && npm install
cd ../inventory-service && npm install
cd ../payment-service && npm install
cd ../notification-service && npm install



Set Up Environment Variables: Create a .env file in each service directory (order-service, inventory-service, payment-service, notification-service):

REDIS_URL=redis://127.0.0.1:6379
MONGO_URI=mongodb://localhost:27017
PORT=3000  # Only needed for order-service



Start MongoDB and Redis:


MongoDB:

mongod

Redis:

redis-server

Verify Redis:

redis-cli ping

Expect: PONG

Building the Project

Build each service individually by running npm run build in their respective directories:


Order Service:

cd order-service
npm run build



Inventory Service:

cd inventory-service
npm run build



Payment Service:

cd payment-service
npm run build



Notification Service:

cd notification-service
npm run build

This compiles TypeScript to JavaScript, outputting to the dist/ folder in each service.

Running the Application

Start each service in a separate terminal:





Order Service:

cd order-service
npm start

Expect: Order Service running on port 3000



Inventory Service:

cd inventory-service
npm start

Expect: Inventory Service running



Payment Service:

cd payment-service
npm start

Expect: Payment Service running



Notification Service:

cd notification-service
npm start

Expect: Notification Service running

Recommended Start Order: Start inventory-service, payment-service, and notification-service before order-service to ensure subscribers are ready for events.

Expected Startup Logs (across terminals):

PubSub: Publisher connected to Redis
PubSub: Subscriber connected to Redis
Connecting to MongoDB...
Connected to MongoDB
Inventory Service: Subscribing to OrderCreated events
Inventory Service running
Payment Service running
Notification Service running
Order Service running on port 3000

Testing the Application





Create an Order:

curl -X POST http://localhost:3000/orders -H "Content-Type: application/json" -d '{"userId":"user123","items":[{"itemId":"item1","quantity":2}]}'

Expected Response:

{"orderId":"uuid","status":"created"}

Expected Logs:

Order Service: Published OrderCreated for order <orderId>
Inventory Service: Received OrderCreated for order <orderId>
Inventory Service: Published InventoryReserved for order <orderId>
Payment Service: Received InventoryReserved for order <orderId>
Payment Service: Published PaymentCompleted for order <orderId>
Notification Service: Received PaymentCompleted for order <orderId>
Notification Service: Sent notification: Order <orderId>: Payment successful
Order Service: Received PaymentCompleted for order <orderId>



Check Order Status:

curl http://localhost:3000/orders/<orderId>

Expected Response:

{"orderId":"uuid","status":"payment_completed"}



Test Insufficient Inventory:

curl -X POST http://localhost:3000/orders -H "Content-Type: application/json" -d '{"userId":"user123","items":[{"itemId":"item1","quantity":100}]}'

Expected Logs:

Inventory Service: Published InventoryFailed for order <orderId>: Insufficient stock for item item1
Order Service: Received InventoryFailed for order <orderId>



Verify MongoDB Records:





Order Service:

mongosh
use order-service
db.orders.find().pretty()



Inventory Service:

use inventory-service
db.inventory.find().pretty()



Payment Service:

use payment-service
db.payments.find().pretty()



Notification Service:

use notification-service
db.notifications.find().pretty()

