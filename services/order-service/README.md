ScaleGate – Order Service
1. Overview

The Order Service is responsible for managing customer orders in the ScaleGate e-commerce application.

It allows customers to create orders by selecting products and providing shipping information.

The Order Service communicates with User Service and Product Service to verify users and products before creating an order.

It uses Node.js, Express.js, TypeScript, MongoDB, Mongoose, and Axios.

Responsibilities
Create new customer orders.
Verify users through User Service.
Verify products through Product Service.
Check available product stock.
Calculate the total order amount.
Store order information in MongoDB.
Retrieve all orders.
Retrieve a specific order by MongoDB ID.
Maintain order status.
2. Technologies Used
Node.js
Express.js
TypeScript
MongoDB
Mongoose
Axios
dotenv
3. Project Structure
text
order-service/
│
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── serviceConfig.ts
│   │
│   ├── controllers/
│   │   └── orderController.ts
│   │
│   ├── models/
│   │   └── orderModel.ts
│   │
│   ├── routes/
│   │   └── orderRoutes.ts
│   │
│   ├── services/
│   │   └── orderService.ts
│   │
│   └── server.ts
│
├── .env
├── package.json
└── tsconfig.json

Folder Responsibilities
Folder/File	Responsibility
config/db.ts	Connects Order Service to MongoDB
config/serviceConfig.ts	Stores URLs of other microservices
controllers/	Handles HTTP requests and responses
models/	Defines Order, OrderItem and Address schemas
routes/	Defines Order API endpoints
services/	Contains order business logic and Axios communication
server.ts	Initializes and starts the service
.env	Stores environment configuration
4. Environment Configuration

Create a .env file.

env
MONGO_URI=mongodb://localhost:27017/ScaleGate_orders_db

PORT=3003

USER_SERVICE_URL=http://localhost:3001
PRODUCT_SERVICE_URL=http://localhost:3002

MongoDB Database

Database name: ScaleGate_orders_db

Collection name: orders

Microservice URLs
Service	URL	Port
User Service	http://localhost:3001	3001
Product Service	http://localhost:3002	3002
Order Service	http://localhost:3003	3003
5. Installation

Install dependencies:

bash
npm install


Required packages:

bash
npm install express mongoose dotenv axios
npm install --save-dev typescript ts-node-dev @types/express @types/node

6. Run the Service

Make sure MongoDB, User Service and Product Service are running.

Start Order Service:

bash
npm run dev


The service runs at:

text
http://localhost:3003


Health check:

http
GET http://localhost:3003/health


Expected response:

json
{
  "success": true,
  "message": "Order service is running"
}

7. API Documentation

Base URL:

text
http://localhost:3003/api/orders

7.1 Create Order

Method: POST

Endpoint:

http
POST /api/orders


Purpose:

Creates a new customer order.

Before saving the order, Order Service performs the following operations:

Receives user ID, products, quantities and shipping address.
Calls User Service to verify that the user exists.
Calls Product Service to verify each product.
Checks whether sufficient product stock is available.
Retrieves product names and prices.
Calculates the total order amount.
Saves the order in MongoDB.

Request Body:

json
{
  "userId": "YOUR_USER_MONGODB_ID",

  "items": [
    {
      "productId": "YOUR_PRODUCT_MONGODB_ID",
      "quantity": 2
    }
  ],

  "shippingAddress": {
    "street": "MG Road",
    "city": "Lucknow",
    "state": "Uttar Pradesh",
    "pincode": "226001",
    "country": "India"
  }
}


Success Response: 201 Created

json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "_id": "YOUR_ORDER_MONGODB_ID",
    "userId": "YOUR_USER_MONGODB_ID",
    "items": [
      {
        "productId": "YOUR_PRODUCT_MONGODB_ID",
        "productName": "iPhone 16",
        "price": 79999,
        "quantity": 2
      }
    ],
    "shippingAddress": {
      "street": "MG Road",
      "city": "Lucknow",
      "state": "Uttar Pradesh",
      "pincode": "226001",
      "country": "India"
    },
    "totalAmount": 159998,
    "status": "PENDING"
  }
}

7.2 Get All Orders

Method: GET

Endpoint:

http
GET /api/orders


Purpose:

Retrieves all orders stored in the MongoDB orders collection.

Orders are returned with the newest orders first.

Success Response: 200 OK

json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "YOUR_ORDER_MONGODB_ID",
      "userId": "YOUR_USER_MONGODB_ID",
      "totalAmount": 159998,
      "status": "PENDING"
    }
  ]
}

7.3 Get Order By ID

Method: GET

Endpoint:

http
GET /api/orders/:id


Purpose:

Retrieves a specific order using its MongoDB ObjectId.

Example:

http
GET /api/orders/676a12345678901234567890


Success Response: 200 OK

json
{
  "success": true,
  "data": {
    "_id": "676a12345678901234567890",
    "userId": "YOUR_USER_MONGODB_ID",
    "totalAmount": 159998,
    "status": "PENDING"
  }
}

8. API Summary
Method	Endpoint	Description
GET	/health	Check service health
POST	/api/orders	Create a new order
GET	/api/orders	Get all orders
GET	/api/orders/:id	Get order by ID
9. Database Schema

Each order document contains:

Field	Type	Description
_id	ObjectId	Automatically generated order ID
userId	ObjectId	Reference to the user
items	Array	Products included in the order
items.productId	ObjectId	Reference to the product
items.productName	String	Product name snapshot
items.price	Number	Product price at order time
items.quantity	Number	Ordered quantity
shippingAddress	Object	Delivery address
totalAmount	Number	Total order amount
status	String	Current order status
createdAt	Date	Order creation time
updatedAt	Date	Last update time
Order Status

The current schema supports:

Status	Description
PENDING	Order has been created
CONFIRMED	Order has been confirmed
CANCELLED	Order has been cancelled

The current APIs create orders with PENDING status. Status update functionality is not yet implemented.

10. How to Use

Follow these steps to create an order.

Step 1: Start MongoDB

Ensure your local MongoDB server is running.

Step 2: Start User Service
bash
cd user-service
npm run dev

Step 3: Start Product Service
bash
cd product-service
npm run dev

Step 4: Create a User

Use User Service:

http
POST http://localhost:3001/api/users


Save the returned MongoDB _id.

Step 5: Create a Product

Use Product Service:

http
POST http://localhost:3002/api/products


Save the returned MongoDB _id.

Step 6: Start Order Service
bash
cd order-service
npm run dev

Step 7: Create an Order

Use:

http
POST http://localhost:3003/api/orders


Provide the user ID and product ID obtained from the previous steps.

Order Service will verify the user and product before saving the order.

Step 8: Retrieve Orders

Get all orders:

http
GET http://localhost:3003/api/orders


Get a specific order:

http
GET http://localhost:3003/api/orders/YOUR_ORDER_MONGODB_ID

11. Microservice Communication

Order Service communicates with two other microservices using Axios.

User Service Communication

Endpoint:

http
GET http://localhost:3001/api/users/:id


Purpose:

Verify that the customer exists.
Prevent orders from being created for invalid users.
Product Service Communication

Endpoint:

http
GET http://localhost:3002/api/products/:id


Purpose:

Verify that products exist.
Retrieve product names.
Retrieve product prices.
Check available stock.
Communication Flow
text
Client
  |
  v
Order Service
  |
  |---- Axios Request ----> User Service
  |                            |
  |<---- User Details ----------|
  |
  |---- Axios Request ----> Product Service
  |                            |
  |<---- Product Details -------|
  |
  v
Calculate Total Amount
  |
  v
Save Order in MongoDB
  |
  v
Return Order Response

12. Important Notes
User IDs and Product IDs are MongoDB ObjectIds.
Order IDs are automatically generated MongoDB ObjectIds.
Product names and prices are stored as snapshots in order items.
Order Service does not directly access User Service or Product Service databases.
Communication happens through REST APIs using Axios.
Product stock is checked but not deducted in the current implementation.
If either dependent service is unavailable, order creation fails.
The current implementation does not include payment processing.

ScaleGate Order Service – Responsible for Order Creation and Order Management.