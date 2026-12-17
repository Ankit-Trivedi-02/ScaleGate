ScaleGate – User Service
1. Overview

The User Service is a microservice responsible for managing user information in the ScaleGate application.

It provides REST APIs to create, retrieve, update, and delete users.

The service uses Node.js, Express.js, TypeScript, MongoDB, and Mongoose for its implementation.

Responsibilities
Create new users.
Retrieve all registered users.
Retrieve a specific user by MongoDB ID.
Update existing user information.
Delete users.
Store user information in MongoDB.
2. Technologies Used
Node.js
Express.js
TypeScript
MongoDB
Mongoose
dotenv
3. Project Structure
text
user-service/
│
├── src/
│   ├── config/
│   │   └── db.ts
│   │
│   ├── controllers/
│   │   └── userController.ts
│   │
│   ├── models/
│   │   └── userModel.ts
│   │
│   ├── routes/
│   │   └── userRoutes.ts
│   │
│   ├── services/
│   │   └── userService.ts
│   │
│   └── server.ts
│
├── .env
├── package.json
└── tsconfig.json

Folder Responsibilities
Folder/File	Responsibility
config/db.ts	Establishes MongoDB connection
controllers/	Handles HTTP requests and responses
models/	Defines the User MongoDB schema
routes/	Defines User API endpoints
services/	Contains database CRUD operations
server.ts	Initializes Express and starts the service
.env	Stores environment variables
4. Environment Configuration

Create a .env file in the root directory.

env
MONGO_URI=mongodb://localhost:27017/ScaleGate_users_db
PORT=3001

MongoDB Database

Database name: ScaleGate_users_db

Collection name: users

MongoDB automatically creates the database and collection when the first user is inserted.

5. Installation

Install dependencies:

bash
npm install


Install required packages if not already installed:

bash
npm install express mongoose dotenv
npm install --save-dev typescript ts-node-dev @types/express @types/node

6. Run the Service

Start MongoDB first.

Run the development server:

bash
npm run dev


The service runs at:

text
http://localhost:3001


Health check:

http
GET http://localhost:3001/health


Expected response:

json
{
  "success": true,
  "message": "User service is running"
}

7. API Documentation

Base URL:

text
http://localhost:3001/api/users

7.1 Create User

Method: POST

Endpoint:

http
POST /api/users


Purpose:

Creates a new user and stores the information in MongoDB.

Request Body:

json
{
  "name": "John",
  "email": "john@gmail.com"
}


Success Response: 201 Created

json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "_id": "YOUR_MONGODB_ID",
    "name": "John",
    "email": "john@gmail.com"
  }
}

7.2 Get All Users

Method: GET

Endpoint:

http
GET /api/users


Purpose:

Retrieves all users stored in the MongoDB users collection.

Success Response: 200 OK

json
{
  "success": true,
  "data": [
    {
      "_id": "YOUR_MONGODB_ID",
      "name": "John",
      "email": "john@gmail.com"
    }
  ]
}

7.3 Get User By ID

Method: GET

Endpoint:

http
GET /api/users/:id


Purpose:

Retrieves a specific user using their MongoDB ObjectId.

Example:

http
GET /api/users/676a12345678901234567890


Success Response: 200 OK

json
{
  "success": true,
  "data": {
    "_id": "676a12345678901234567890",
    "name": "John",
    "email": "john@gmail.com"
  }
}

7.4 Update User

Method: PUT

Endpoint:

http
PUT /api/users/:id


Purpose:

Updates the name or email of an existing user.

Request Body:

json
{
  "name": "John Updated",
  "email": "johnupdated@gmail.com"
}


You can also update individual fields.

Success Response: 200 OK

json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "_id": "YOUR_MONGODB_ID",
    "name": "John Updated",
    "email": "johnupdated@gmail.com"
  }
}

7.5 Delete User

Method: DELETE

Endpoint:

http
DELETE /api/users/:id


Purpose:

Deletes an existing user from MongoDB.

Success Response: 200 OK

json
{
  "success": true,
  "message": "User deleted successfully"
}

8. API Summary
Method	Endpoint	Description
GET	/health	Check service health
POST	/api/users	Create user
GET	/api/users	Get all users
GET	/api/users/:id	Get user by ID
PUT	/api/users/:id	Update user
DELETE	/api/users/:id	Delete user
9. Database Schema

Each user document contains:

Field	Type	Description
_id	ObjectId	Automatically generated ID
name	String	User name
email	String	Unique user email
createdAt	Date	Creation timestamp
updatedAt	Date	Last update timestamp
10. How to Use
Start MongoDB.
Configure the .env file.
Run npm install.
Start the service using npm run dev.
Open Postman.
Use http://localhost:3001/api/users to access the APIs.
Create a user and use the returned MongoDB _id for further operations.
11. Important Notes
User IDs are MongoDB ObjectIds, not numeric IDs.
Email addresses must be unique.
MongoDB stores all user records permanently until deleted.
The service runs independently on port 3001.

ScaleGate User Service – Responsible for User Management.