# Express.js User Management API

A RESTful API built with Express.js and Prisma for managing user data. This project provides CRUD operations for user management with a SQL Server database backend.

## 🚀 Features

- **Create Users**: Add new users with firstName, lastName, and email
- **Read Users**: Retrieve all users or get a specific user by ID
- **Update Users**: Modify existing user information
- **Delete Users**: Remove users from the database
- **Database Integration**: Uses Prisma ORM with SQL Server
- **Error Handling**: Comprehensive error handling for all endpoints

## 🛠️ Tech Stack

- **Backend**: Express.js
- **Database**: SQL Server
- **ORM**: Prisma
- **Runtime**: Node.js
- **Development**: Nodemon for hot reloading

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- SQL Server database
- npm or yarn package manager

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd express-js
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory and add your database connection string:
   ```env
   DATABASE_URL="sqlserver://username:password@localhost:1433;database=your_database_name"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

## 🏃‍♂️ Running the Application

Start the development server:
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Endpoints

### Users

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/users` | Create a new user | `{ "firstName": "string", "lastName": "string", "email": "string" }` |
| GET | `/users` | Get all users | - |
| GET | `/users/:id` | Get user by ID | - |
| PUT | `/users/:id` | Update user by ID | `{ "firstName": "string", "lastName": "string", "email": "string" }` |
| DELETE | `/users/:id` | Delete user by ID | - |

### Example API Usage

**Create a user:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "brian",
    "lastName": "gitonga",
    "email": "briangitongamwiti@gmail.com"
  }'
```

**Get all users:**
```bash
curl http://localhost:3000/users
```

**Get user by ID:**
```bash
curl http://localhost:3000/users/{user-id}
```

**Update a user:**
```bash
curl -X PUT http://localhost:3000/users/{user-id} \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@example.com"
  }'
```

**Delete a user:**
```bash
curl -X DELETE http://localhost:3000/users/{user-id}
```

## 🗄️ Database Schema

The User model includes the following fields:

- `id`: Unique identifier (UUID)
- `firstName`: User's first name
- `lastName`: User's last name
- `email`: User's email address (unique)
- `isDeleted`: Soft delete flag
- `createdAt`: Timestamp when user was created
- `updatedAt`: Timestamp when user was last updated

## 🔧 Development

### Project Structure
```
express-js/
├── index.js              # Main application file
├── package.json          # Dependencies and scripts
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── migrations/       # Database migrations
└── readme.md            # Project documentation
```

### Available Scripts

- `npm start`: Start the development server with nodemon
- `npx prisma generate`: Generate Prisma client
- `npx prisma db push`: Push schema changes to database
- `npx prisma studio`: Open Prisma Studio for database management

## 🐛 Error Handling

The API includes comprehensive error handling:
- Returns appropriate HTTP status codes
- Provides meaningful error messages
- Logs errors to console for debugging

## 📝 Notes

- The application uses ES6 modules (`"type": "module"` in package.json)
- All endpoints return JSON responses
- The server runs on port 3000 by default
- Database operations are handled asynchronously with proper error handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## 📄 License

You are not allowed to distribute, clone or modify this source code with out approval of the repo owner. For more info email me on briangitongamwiti@gmail.com
