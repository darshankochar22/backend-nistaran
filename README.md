# Nistaran Backend API

Backend API server for Nistaran Services application with MongoDB and Clerk authentication.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

3. Update the `.env` file with your MongoDB connection string and Clerk secret key.

4. Start the server:

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## API Endpoints

### Health Check

- `GET /api/health` - Check if API is running

### Bookings

- `GET /api/bookings/user/:userId` - Get all bookings for a user
- `GET /api/bookings/:id` - Get a specific booking
- `POST /api/bookings` - Create a new booking
- `PUT /api/bookings/:id` - Update a booking
- `DELETE /api/bookings/:id` - Delete a booking

### Services

- `GET /api/services` - Get all active services
- `GET /api/services/:serviceId` - Get a specific service
- `POST /api/services` - Create a new service (admin)
- `PUT /api/services/:serviceId` - Update a service

### Users

- `GET /api/users/:clerkUserId` - Get user by Clerk ID
- `POST /api/users` - Create or update user
- `PUT /api/users/:clerkUserId` - Update user
- `POST /api/users/:clerkUserId/addresses` - Add address to user

## Database Models

### Booking

- userId (Clerk user ID)
- serviceId
- serviceName
- serviceType
- status (pending, confirmed, in-progress, completed, cancelled)
- scheduledDate
- address
- contactPhone
- price
- notes

### Service

- serviceId (unique)
- name
- description
- category
- pricing
- features
- rating
- reviewCount
- isActive

### User

- clerkUserId (unique)
- email
- firstName
- lastName
- phoneNumber
- addresses
- preferences
