"# Store Rating System

A full-stack web application for rating stores with role-based access control.

## Tech Stack

- **Backend**: Express.js + MongoDB
- **Frontend**: React.js + Tailwind CSS
- **Authentication**: JWT-based

## Features

### Three User Roles

1. **System Administrator**
   - View dashboard with stats (total users, stores, ratings)
   - Add/manage users and stores
   - Filter and sort listings
   - View detailed user information

2. **Normal User**
   - Sign up and login
   - View all registered stores
   - Search stores by name/address
   - Submit ratings (1-5) for stores
   - Modify existing ratings
   - Update password

3. **Store Owner**
   - Login to view store dashboard
   - See average rating of their store
   - View list of users who rated their store
   - Update password

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- Yarn package manager

### Installation

1. **Backend Setup**
```bash
cd /app/backend
yarn install
```

2. **Frontend Setup**
```bash
cd /app/frontend
yarn install
```

### Running the Application

The application is managed by Supervisor and runs automatically:

```bash
# Check status
sudo supervisorctl status

# Restart services
sudo supervisorctl restart backend
sudo supervisorctl restart frontend
sudo supervisorctl restart all
```

### Default Credentials

**Admin Account:**
- Email: `admin@storerating.com`
- Password: `Admin@123456`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User signup
- `POST /api/auth/login` - User login
- `PUT /api/auth/update-password` - Update password
- `GET /api/auth/me` - Get current user info

### Admin Routes (requires admin role)
- `GET /api/admin/dashboard` - Get dashboard stats
- `POST /api/admin/users` - Add new user
- `GET /api/admin/users` - Get all users (with filters & sorting)
- `GET /api/admin/users/:userId` - Get user details
- `POST /api/admin/stores` - Add new store
- `GET /api/admin/stores` - Get all stores (with filters & sorting)

### User Routes (requires user role)
- `GET /api/user/stores` - Get all stores with ratings
- `POST /api/user/ratings` - Submit rating
- `PUT /api/user/ratings/:ratingId` - Update rating

### Store Owner Routes (requires store_owner role)
- `GET /api/store-owner/store` - Get store details
- `GET /api/store-owner/ratings` - Get store ratings

## Form Validations

- **Name**: 20-60 characters
- **Email**: Standard email format
- **Password**: 8-16 characters, at least one uppercase letter and one special character
- **Address**: Maximum 400 characters

## Usage Examples

### 1. User Signup
```bash
curl -X POST http://localhost:8001/api/auth/signup \
  -H \"Content-Type: application/json\" \
  -d '{
    \"name\": \"John Doe Test User One\",
    \"email\": \"user@example.com\",
    \"password\": \"Test@123456\",
    \"address\": \"123 Main Street, City, State 12345, Country\"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8001/api/auth/login \
  -H \"Content-Type: application/json\" \
  -d '{
    \"email\": \"admin@storerating.com\",
    \"password\": \"Admin@123456\"
  }'
```

### 3. Admin: Create Store
```bash
curl -X POST http://localhost:8001/api/admin/stores \
  -H \"Authorization: Bearer YOUR_ADMIN_TOKEN\" \
  -H \"Content-Type: application/json\" \
  -d '{
    \"name\": \"Best Coffee Shop Downtown Location\",
    \"email\": \"coffee@example.com\",
    \"address\": \"456 Coffee Street, Downtown, State 54321, Country\",
    \"ownerName\": \"Jane Smith Owner Account\",
    \"ownerPassword\": \"Owner@123456\"
  }'
```

### 4. User: Submit Rating
```bash
curl -X POST http://localhost:8001/api/user/ratings \
  -H \"Authorization: Bearer YOUR_USER_TOKEN\" \
  -H \"Content-Type: application/json\" \
  -d '{
    \"storeId\": \"STORE_ID\",
    \"rating\": 5
  }'
```

## Frontend Pages

- `/login` - Login page
- `/signup` - User signup page
- `/admin/dashboard` - Admin dashboard
- `/admin/users` - User management
- `/admin/stores` - Store management
- `/user/stores` - User store listings
- `/store-owner/dashboard` - Store owner dashboard

## Features Implemented

✅ Role-based access control
✅ JWT authentication
✅ Password hashing with bcrypt
✅ Form validation (frontend & backend)
✅ Sorting on all tables
✅ Filtering on admin listings
✅ Search functionality for stores
✅ Rating system (1-5 stars)
✅ Average rating calculation
✅ Responsive UI with Tailwind CSS
✅ Protected routes
✅ Password update functionality

## Database Schema

### Users Collection
```javascript
{
  id: String (UUID),
  name: String (20-60 chars),
  email: String (unique),
  password: String (hashed),
  address: String (max 400 chars),
  role: String (admin/user/store_owner),
  storeId: String (for store owners),
  timestamps: true
}
```

### Stores Collection
```javascript
{
  id: String (UUID),
  name: String (20-60 chars),
  email: String (unique),
  address: String (max 400 chars),
  ownerId: String,
  timestamps: true
}
```

### Ratings Collection
```javascript
{
  id: String (UUID),
  storeId: String,
  userId: String,
  rating: Number (1-5),
  timestamps: true
}
// Unique index on (storeId, userId)
```

## Testing

All backend APIs have been tested and verified working:
- User authentication ✅
- User signup ✅
- Store creation ✅
- Rating submission ✅
- Rating modification ✅
- Dashboard statistics ✅
- Filtering and sorting ✅

## URLs

- **Frontend**: https://pdf-analyzer-80.preview.emergentagent.com
- **Backend API**: https://pdf-analyzer-80.preview.emergentagent.com/api

## Notes

- When creating a store, a store owner account is automatically created with email format: `owner_{store_email}`
- Users can only submit one rating per store, but can modify it later
- All passwords must meet validation requirements
- All routes are protected based on user roles
- Frontend has hot reload enabled for development
"