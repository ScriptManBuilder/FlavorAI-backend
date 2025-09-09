# FlavorAI Backend

A modern recipe discovery platform backend built with NestJS, PostgreSQL, and Prisma ORM.

## Features

- User authentication with JWT
- Recipe CRUD operations with image upload
- Recipe rating and review system
- Personal recipe notes
- Advanced search and filtering
- RESTful API design
- Docker containerization

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 12+
- Docker (optional)

### Installation

```bash
# Clone and install
npm install

# Setup environment
cp .env.example .env
# Edit .env with your database credentials

# Database setup
npx prisma migrate dev
npx prisma db seed

# Start development server
npm run start:dev
```

Server runs at: `http://localhost:3000/api`

## Docker Setup

For easy local development setup:

```bash
# Start all services with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Docker Compose includes:
- PostgreSQL database (port 5432)
- Backend API (port 3000)

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Recipes
- `GET /api/recipes` - Get all recipes (with filters)
- `GET /api/recipes/:id` - Get specific recipe
- `POST /api/recipes` - Create recipe (auth required)
- `PUT /api/recipes/:id` - Update recipe (auth required)
- `DELETE /api/recipes/:id` - Delete recipe (auth required)
- `GET /api/recipes/user/:userId` - Get user's recipes

### Ratings
- `POST /api/recipes/:recipeId/ratings` - Rate recipe (auth required)
- `GET /api/recipes/:recipeId/ratings` - Get recipe ratings

### Notes
- `POST /api/recipes/:recipeId/notes` - Add note (auth required)
- `GET /api/users/notes` - Get user's notes (auth required)
- `PUT /api/notes/:id` - Update note (auth required)
- `DELETE /api/notes/:id` - Delete note (auth required)

### File Upload
- `POST /api/uploads/image` - Upload image
- `GET /api/uploads/:filename` - Get uploaded image

## Query Parameters

Recipe filtering example:
```
GET /api/recipes?search=pasta&cuisine=italian&difficulty=MEDIUM&page=1&limit=10
```

Available filters:
- `search` - Search in title/description
- `cuisine` - Filter by cuisine
- `difficulty` - EASY/MEDIUM/HARD
- `tags` - Comma-separated tags
- `page` - Page number
- `limit` - Items per page
- `sortBy` - Sort field
- `sortOrder` - asc/desc

## Example Requests

### User Registration
```json
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

### Create Recipe
```json
POST /api/recipes
Authorization: Bearer <token>
{
  "title": "Spaghetti Carbonara",
  "description": "Classic Italian pasta",
  "ingredients": ["400g spaghetti", "200g pancetta", "4 eggs"],
  "instructions": ["Cook pasta", "Fry pancetta", "Mix with eggs"],
  "prepTime": 15,
  "cookTime": 20,
  "servings": 4,
  "difficulty": "MEDIUM",
  "cuisine": "Italian",
  "tags": ["pasta", "italian"]
}
```

### Rate Recipe
```json
POST /api/recipes/:recipeId/ratings
Authorization: Bearer <token>
{
  "rating": 5,
  "comment": "Excellent recipe!"
}
```

## Database

### Models
- **Users** - Authentication and user data
- **Recipes** - Recipe information and media
- **Ratings** - User ratings and reviews
- **RecipeNotes** - Personal user notes

### Management
```bash
# Database browser
npx prisma studio

# Create migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset
```

### Test Data
Seed includes:
- Test users: `john@example.com`, `jane@example.com`
- Sample recipes with ratings
- Password: `password123`

## Technology Stack

- **NestJS** - Node.js framework
- **TypeScript** - Type-safe JavaScript
- **PostgreSQL** - Database
- **Prisma** - Database ORM
- **JWT** - Authentication
- **Multer** - File uploads
- **bcryptjs** - Password hashing

## Environment Variables

```env
DATABASE_URL="postgresql://user:pass@localhost:5432/flavorai_db"
NODE_ENV="development"
PORT=3000
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
CORS_ORIGIN="http://localhost:3001"
```

## Project Structure

```
src/
├── auth/           # Authentication
├── recipes/        # Recipe management
├── ratings/        # Rating system
├── recipe-notes/   # Personal notes
├── prisma/         # Database service
├── config/         # Configuration
└── main.ts         # Application entry
```

## Security

- JWT token authentication
- Password hashing with bcryptjs
- Input validation
- CORS protection
- File upload validation
- SQL injection prevention

## Testing

```bash
npm run test        # Unit tests
npm run test:e2e    # Integration tests
npm run test:cov    # Coverage report
```

## Deployment

### Production Build
```bash
npm run build
npm run start:prod
```

### Platform Support
- Heroku ready
- Railway compatible
- Docker containerized
- AWS/DigitalOcean ready

## Performance

- Database indexing
- Query optimization
- Pagination support
- Efficient file handling
- Response caching ready

## License

MIT License