# AgentMarket - Automation Agent Marketplace

Production-grade SaaS platform for discovering, buying, and running automation agents.

## Tech Stack

### Frontend
- React.js (JavaScript)
- Tailwind CSS
- Framer Motion
- React Router

### Backend
- Node.js + Express
- PostgreSQL
- Drizzle ORM

## Project Structure

```
project/
├── src/                    # Frontend React application
│   ├── components/         # Reusable components
│   ├── pages/              # Page components
│   ├── contexts/           # React contexts
│   ├── hooks/              # Custom hooks
│   ├── lib/                # API client and utilities
│   └── styles/             # Global styles
├── server/                 # Backend Express server
│   ├── db/                 # Database schema
│   ├── routes/             # API routes
│   └── middleware/         # Express middleware
└── package.json
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL 14+

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure database in `.env`:
```
DATABASE_URL=postgresql://user:password@localhost:5432/agentmarket
JWT_SECRET=your-secret-key
```

4. Initialize database:
```bash
npm run db:push
```

5. Run development servers:
```bash
npm run dev
```

Frontend will run on http://localhost:3000
Backend will run on http://localhost:5000

## Features

### For Buyers
- Browse marketplace of automation agents
- Filter by category, price, rating
- Try agents with demo inputs
- Purchase and manage agents
- View execution history

### For Creators
- Upload and publish agents
- Define input/output schemas
- Set pricing (free/paid)
- View analytics and revenue
- Manage agent versions

### Platform
- User authentication
- Agent execution engine
- Payment processing
- Access control
- Usage analytics

## API Endpoints

### Auth
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/verify` - Verify token

### Agents
- GET `/api/agents` - List all agents
- GET `/api/agents/:id` - Get agent details
- POST `/api/agents` - Create agent (creator only)
- PUT `/api/agents/:id` - Update agent (creator only)
- DELETE `/api/agents/:id` - Delete agent (creator only)

### Execution
- POST `/api/execute/:agentId` - Execute agent
- GET `/api/executions` - Get execution history
- GET `/api/executions/:id` - Get execution details

### Creator
- GET `/api/creator/agents` - Get creator's agents
- GET `/api/creator/analytics/:agentId` - Get agent analytics
- GET `/api/creator/revenue` - Get revenue data

### Purchase
- POST `/api/purchase` - Purchase agent
- GET `/api/purchase/my-agents` - Get purchased agents

## Database Schema

### Tables
- `users` - User accounts
- `agents` - Automation agents
- `executions` - Execution history
- `user_agent_access` - Purchase records
- `reviews` - Agent reviews
- `transactions` - Payment transactions

## Development

### Run frontend only:
```bash
npm run dev:client
```

### Run backend only:
```bash
npm run dev:server
```

### Build for production:
```bash
npm run build
```

## License

MIT
