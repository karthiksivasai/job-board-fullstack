# Job Board Application

A full-stack job board application built with Next.js, NestJS, and PostgreSQL. This application allows users to browse job listings with advanced filtering and enables employers to post new job opportunities.

## 🚀 Features

### Frontend (Next.js + Mantine)
- **Modern UI**: Clean, responsive design matching Figma specifications
- **Job Search**: Search by job title, company, or description
- **Advanced Filters**: Filter by location, job type, and salary range
- **Job Cards**: Beautiful job cards with company logos and key details
- **Create Jobs**: Form for employers to post new job opportunities
- **Real-time Filtering**: Dynamic filtering with API integration

### Backend (NestJS + PostgreSQL)
- **RESTful API**: Clean API endpoints for job management
- **Database**: PostgreSQL with Prisma ORM
- **Validation**: Input validation with class-validator
- **Filtering**: Advanced search and filter capabilities
- **CORS**: Configured for frontend integration

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **Mantine UI** - Modern React components library
- **React Hook Form** - Form handling and validation
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **NestJS** - Progressive Node.js framework
- **PostgreSQL** - Relational database
- **Prisma** - Database ORM
- **Class Validator** - Validation decorators
- **TypeScript** - Type safety

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### 1. Clone and Setup Backend

```bash
cd job-board-backend
npm install

# Set up environment variables
cp env.example .env
# Edit .env with your PostgreSQL connection string

# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed the database with sample data
npm run db:seed

# Start the backend server
npm run start:dev
```

The backend will be available at `http://localhost:3001`

### 2. Setup Frontend

```bash
cd job-board-frontend
npm install

# Set up environment variables
cp env.local.example .env.local
# Edit .env.local with your API URL (default: http://localhost:3001)

# Start the frontend development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🗄️ Database Schema

### Job Model
```prisma
model Job {
  id          String   @id @default(cuid())
  title       String
  company     String
  location    String
  salaryMin   Int
  salaryMax   Int
  jobType     String
  experience  String
  description String
  logo        String?
  deadline    DateTime
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## 🔌 API Endpoints

### Jobs
- `GET /jobs` - Get all jobs with optional filtering
- `GET /jobs/:id` - Get a specific job
- `POST /jobs` - Create a new job
- `DELETE /jobs/:id` - Delete a job

### Query Parameters for GET /jobs
- `search` - Search in title, company, or description
- `location` - Filter by location
- `jobType` - Filter by job type
- `salaryMin` - Minimum salary filter
- `salaryMax` - Maximum salary filter
- `page` - Page number for pagination
- `limit` - Number of jobs per page

## 🎨 Design System

The application follows the Figma design specifications with:
- **Color Palette**: Purple primary (#8b5cf6), blue accents (#3b82f6)
- **Typography**: Inter font family
- **Spacing**: Consistent 8px grid system
- **Components**: Mantine UI components with custom styling
- **Responsive**: Mobile-first responsive design

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Render/Heroku)
1. Connect your GitHub repository
2. Set environment variables (DATABASE_URL, PORT, NODE_ENV)
3. Deploy with automatic builds

### Database (PostgreSQL)
- Use managed PostgreSQL services like:
  - Supabase
  - PlanetScale
  - Railway
  - Neon

## 🧪 Development

### Running Tests
```bash
# Backend tests
cd job-board-backend
npm run test

# Frontend tests
cd job-board-frontend
npm run test
```

### Database Management
```bash
# Open Prisma Studio
npm run prisma:studio

# Reset database
npm run prisma:migrate:reset
```

## 📝 Environment Variables

### Backend (.env)
```
DATABASE_URL="postgresql://username:password@localhost:5432/jobboard?schema=public"
PORT=3001
NODE_ENV=development
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
