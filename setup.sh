#!/bin/bash

echo "🚀 Setting up Job Board Application..."

# Setup Backend
echo "📦 Setting up backend..."
cd job-board-backend
npm install
echo "✅ Backend dependencies installed"

# Setup Frontend
echo "📦 Setting up frontend..."
cd ../job-board-frontend
npm install
echo "✅ Frontend dependencies installed"

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Set up your PostgreSQL database"
echo "2. Update the DATABASE_URL in job-board-backend/.env"
echo "3. Run database migrations: cd job-board-backend && npm run prisma:migrate"
echo "4. Seed the database: cd job-board-backend && npm run db:seed"
echo "5. Start the backend: cd job-board-backend && npm run start:dev"
echo "6. Start the frontend: cd job-board-frontend && npm run dev"
echo ""
echo "🌐 Frontend will be available at: http://localhost:3000"
echo "🔧 Backend will be available at: http://localhost:3001"
