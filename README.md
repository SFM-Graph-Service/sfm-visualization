# SFM Visualization

Modern React/Next.js frontend for visualizing institutional analysis from the [SFM Core](https://github.com/SFM-Graph-Service/sfm-core) backend.

**Backend Repository**: https://github.com/SFM-Graph-Service/sfm-core  
**PyPI Package**: https://pypi.org/project/sfm-core/

## Features

- Interactive network visualization using React Flow
- Data visualization with Plotly.js
- Modern UI with Tailwind CSS
- TypeScript for type safety
- Docker support for easy deployment

## Tech Stack

- **Framework**: Next.js 14+ with TypeScript
- **Visualization**: 
  - React Flow for network graphs
  - Plotly.js for charts and analytics
- **Styling**: Tailwind CSS
- **API Client**: Axios
- **Deployment**: Docker with multi-stage builds

## Prerequisites

- Node.js 20+
- npm or yarn
- Docker and Docker Compose (for containerized deployment)

## Local Development

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment

Copy the example environment file and update values:

```bash
cp frontend/.env.example frontend/.env.local
```

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
SFM_CORE_API_URL=http://localhost:8000
```

### 3. Run Development Server

```bash
cd frontend
npm run dev
```

The application will be available at http://localhost:3000

## Docker Deployment

### Build and Run with Docker Compose

The `docker-compose.yml` file orchestrates both the SFM Core API and the visualization frontend:

```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

### Build Frontend Only

```bash
docker build -f docker/Dockerfile -t sfm-visualization .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://localhost:8000 \
  sfm-visualization
```

## Project Structure

```
sfm-visualization/
├── frontend/              # Next.js application
│   ├── src/
│   │   ├── app/          # Next.js 14 app router
│   │   ├── components/   # React components
│   │   ├── lib/          # Utility functions and API clients
│   │   └── types/        # TypeScript type definitions
│   ├── public/           # Static assets
│   ├── package.json      # Dependencies
│   ├── next.config.js    # Next.js configuration
│   ├── tsconfig.json     # TypeScript configuration
│   └── tailwind.config.js # Tailwind CSS configuration
├── docker/               # Docker configuration
│   └── Dockerfile        # Multi-stage build for frontend
├── docs/                 # Documentation
├── docker-compose.yml    # Docker Compose orchestration
├── .gitignore
└── README.md
```

## Available Scripts

In the `frontend/` directory:

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Public-facing API URL (browser) | `http://localhost:8000` |
| `SFM_CORE_API_URL` | Server-side API URL | `http://localhost:8000` |
| `NODE_ENV` | Environment mode | `development` |

### Docker Build Arguments

The Dockerfile accepts build-time arguments:

```bash
docker build \
  --build-arg NEXT_PUBLIC_API_URL=https://api.example.com \
  -f docker/Dockerfile \
  -t sfm-visualization .
```

## Development Workflow

1. **Start Backend**: Ensure SFM Core API is running on port 8000
2. **Start Frontend**: Run `npm run dev` in the frontend directory
3. **Make Changes**: Edit files in `frontend/src/`
4. **Hot Reload**: Next.js automatically reloads changes
5. **Type Check**: Run `npm run type-check` before committing
6. **Build**: Test production build with `npm run build && npm start`

## Production Deployment

### Using Docker Compose (Recommended)

```bash
# Production deployment
docker-compose up -d

# Update services
docker-compose pull
docker-compose up -d
```

### Manual Deployment

```bash
cd frontend
npm ci --production
npm run build
npm start
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:

```bash
# Change port in docker-compose.yml or use environment variable
PORT=3001 npm run dev
```

### API Connection Issues

1. Verify SFM Core API is running: `curl http://localhost:8000/health`
2. Check environment variables in `.env.local`
3. Review Docker network configuration in `docker-compose.yml`

### Build Failures

1. Clear Next.js cache: `rm -rf frontend/.next`
2. Reinstall dependencies: `rm -rf frontend/node_modules && npm install`
3. Check Node.js version: `node --version` (should be 20+)

## License

[License information to be added]

## Contributing

[Contributing guidelines to be added]
