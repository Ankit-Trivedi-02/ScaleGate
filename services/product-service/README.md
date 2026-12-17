ScaleGate – Product Service
1. Overview

The Product Service is responsible for managing product information in the ScaleGate e-commerce application.

It provides REST APIs to create, retrieve, update, and delete products.

The service uses Node.js, Express.js, TypeScript, MongoDB, and Mongoose.

Responsibilities
Add new products.
Retrieve all available products.
Retrieve a specific product by MongoDB ID.
Update product information.
Delete products.
Maintain product price and stock information.
Store product information in MongoDB.
2. Technologies Used
Node.js
Express.js
TypeScript
MongoDB
Mongoose
dotenv
3. Project Structure
text
product-service/
│
├── src/
│   ├── config/
│   │   └── db.ts
│   │
│   ├── controllers/
│   │   └── productController.ts
│   │
│   ├── models/
│   │   └── productModel.ts
│   │
│   ├── routes/
│   │   └── productRoutes.ts
│   │
│   ├── services/
│   │   └── productService.ts
│   │
│   └── server.ts
│
├── .env
├── package.json
└── tsconfig.json

Folder Responsibilities
Folder/File	Responsibility
config/db.ts	Connects Product Service to MongoDB
controllers/	Handles incoming HTTP requests
models/	Defines the Product MongoDB schema
routes/	Defines Product API endpoints
services/	Performs product database operations
server.ts	Starts the Express server
.env	Stores database URL and port
4. Environment Configuration

Create a .env file.

env
MONGO_URI=mongodb://localhost:27017/ScaleGate_products_db
PORT=3002

MongoDB Database

Database name: ScaleGate_products_db

Collection name: products

5. Installation

Install dependencies:

bash
npm install


Required packages:

bash
npm install express mongoose dotenv
npm install --save-dev typescript ts-node-dev @types/express @types/node

6. Run the Service

Start MongoDB first.

Run:

bash
npm run dev


The Product Service runs at:

text
http://localhost:3002


Health check:

http
GET http://localhost:3002/health


Expected response:

json
{
  "success": true,
  "message": "Product service is running"
}

7. API Documentation

Base URL:

text
http://localhost:3002/api/products

7.1 Create Product

Method: POST

Endpoint:

http
POST /api/products


Purpose:

Creates a new product and saves it in MongoDB.

Request Body:

json
{
  "name": "iPhone 16",
  "description": "Apple smartphone",
  "price": 79999,
  "stock": 10,
  "category": "Electronics"
}


Success Response: 201 Created

json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "_id": "YOUR_MONGODB_ID",
    "name": "iPhone 16",
    "description": "Apple smartphone",
    "price": 79999,
    "stock": 10,
    "category": "Electronics"
  }
}

7.2 Get All Products

Method: GET

Endpoint:

http
GET /api/products


Purpose:

Retrieves all products from the MongoDB products collection.

Success Response: 200 OK

json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "YOUR_MONGODB_ID",
      "name": "iPhone 16",
      "description": "Apple smartphone",
      "price": 79999,
      "stock": 10,
      "category": "Electronics"
    }
  ]
}

7.3 Get Product By ID

Method: GET

Endpoint:

http
GET /api/products/:id


Purpose:

Retrieves a specific product using its MongoDB ObjectId.

Example:

http
GET /api/products/676a12345678901234567890


Success Response: 200 OK

json
{
  "success": true,
  "data": {
    "_id": "676a12345678901234567890",
    "name": "iPhone 16",
    "description": "Apple smartphone",
    "price": 79999,
    "stock": 10,
    "category": "Electronics"
  }
}

7.4 Update Product

Method: PUT

Endpoint:

http
PUT /api/products/:id


Purpose:

Updates existing product information.

Request Body:

json
{
  "name": "iPhone 16 Pro",
  "price": 119999,
  "stock": 20
}


You can update one or multiple fields.

Success Response: 200 OK

json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "_id": "YOUR_MONGODB_ID",
    "name": "iPhone 16 Pro",
    "description": "Apple smartphone",
    "price": 119999,
    "stock": 20,
    "category": "Electronics"
  }
}

7.5 Delete Product

Method: DELETE

Endpoint:

http
DELETE /api/products/:id


Purpose:

Deletes an existing product from MongoDB.

Success Response: 200 OK

json
{
  "success": true,
  "message": "Product deleted successfully"
}

8. API Summary
Method	Endpoint	Description
GET	/health	Check service health
POST	/api/products	Create product
GET	/api/products	Get all products
GET	/api/products/:id	Get product by ID
PUT	/api/products/:id	Update product
DELETE	/api/products/:id	Delete product
9. Database Schema

Each product document contains:

Field	Type	Description
_id	ObjectId	Automatically generated ID
name	String	Product name
description	String	Product description
price	Number	Product price
stock	Number	Available stock
category	String	Product category
createdAt	Date	Creation timestamp
updatedAt	Date	Last update timestamp
Validation Rules
Product name is required.
Description is required.
Category is required.
Price must be a non-negative number.
Stock must be a non-negative integer.
10. How to Use
Start MongoDB.
Configure the .env file.
Run npm install.
Start Product Service using npm run dev.
Open Postman.
Use http://localhost:3002/api/products.
Create products and save their returned MongoDB _id values.
Use those IDs for retrieving, updating, and deleting products.
11. Microservice Integration

Product Service is also used by Order Service.

Order Service communicates with Product Service using Axios to:

Verify whether a product exists.
Retrieve product details.
Retrieve product price.
Check available stock.

Product Service exposes the product information through REST APIs.

Note: The current Order Service checks stock but does not deduct it. Inventory deduction requires an additional Product Service operation.

12. Important Notes
Product IDs are MongoDB ObjectIds.
Product information is stored in the products collection.
Stock and price validation are implemented.
The service runs independently on port 3002.

ScaleGate Product Service – Responsible for Product and Inventory Information.