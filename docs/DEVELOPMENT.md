# Development Guide

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm 9 or higher
- Docker and Docker Compose (optional, for containerized development)
- Git

### Initial Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd sfm-visualization
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

3. Configure environment:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your local settings:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
SFM_CORE_API_URL=http://localhost:8000
NODE_ENV=development
```

4. Start development server:
```bash
npm run dev
```

Access the application at http://localhost:3000

## Development Commands

### Frontend Commands

In the `frontend/` directory:

```bash
# Development
npm run dev          # Start dev server with hot reload
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Docker Commands

```bash
# Full stack with docker-compose
docker-compose up --build    # Build and start all services
docker-compose up -d         # Run in detached mode
docker-compose logs -f       # Follow logs
docker-compose down          # Stop and remove containers

# Frontend only
docker build -f docker/Dockerfile -t sfm-visualization .
docker run -p 3000:3000 sfm-visualization
```

## Project Structure Explained

```
frontend/
├── src/
│   ├── app/                 # Next.js 14 App Router
│   │   ├── layout.tsx       # Root layout with global providers
│   │   ├── page.tsx         # Home page component
│   │   └── globals.css      # Global styles and Tailwind
│   │
│   ├── components/          # React components
│   │   ├── ui/             # Reusable UI components
│   │   ├── charts/         # Plotly.js chart components
│   │   └── network/        # React Flow network components
│   │
│   ├── lib/                # Utilities and helpers
│   │   ├── api.ts          # Axios API client
│   │   └── utils.ts        # Helper functions
│   │
│   └── types/              # TypeScript type definitions
│       └── index.ts        # Common types and interfaces
│
├── public/                 # Static files (images, fonts, etc.)
├── package.json            # Dependencies and scripts
├── next.config.js          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── .env.example            # Environment variable template
```

## Creating New Components

### UI Component Template

```typescript
// src/components/ui/Button.tsx
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export function Button({ 
  className, 
  variant = 'primary', 
  ...props 
}: ButtonProps) {
  return (
    <button
      className={cn(
        'px-4 py-2 rounded-lg font-medium transition-colors',
        variant === 'primary' && 'bg-primary text-primary-foreground',
        variant === 'secondary' && 'bg-secondary text-secondary-foreground',
        className
      )}
      {...props}
    />
  );
}
```

### Chart Component Template

```typescript
// src/components/charts/LineChart.tsx
'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

interface LineChartProps {
  data: number[];
  labels: string[];
  title?: string;
}

export function LineChart({ data, labels, title }: LineChartProps) {
  const plotData = useMemo(() => [{
    x: labels,
    y: data,
    type: 'scatter',
    mode: 'lines+markers',
  }], [data, labels]);

  return (
    <Plot
      data={plotData}
      layout={{
        title,
        autosize: true,
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
    />
  );
}
```

### Network Graph Component Template

```typescript
// src/components/network/NetworkGraph.tsx
'use client';

import { useCallback } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';

interface NetworkGraphProps {
  nodes: Node[];
  edges: Edge[];
}

export function NetworkGraph({ nodes: initialNodes, edges: initialEdges }: NetworkGraphProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="w-full h-[600px]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      >
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}
```

## API Integration

### Adding New API Endpoints

Edit `src/lib/api.ts`:

```typescript
export const api = {
  // Existing endpoints
  health: () => apiClient.get('/health'),
  
  // Add new endpoints
  getInstitutions: () => apiClient.get<Institution[]>('/institutions'),
  getAnalysis: (id: string) => apiClient.get<Analysis>(`/analysis/${id}`),
  createAnalysis: (data: CreateAnalysisRequest) => 
    apiClient.post<Analysis>('/analysis', data),
};
```

### Using API in Components

```typescript
'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { Institution } from '@/types';

export function InstitutionList() {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getInstitutions()
      .then(response => {
        setInstitutions(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {institutions.map(inst => (
        <li key={inst.id}>{inst.name}</li>
      ))}
    </ul>
  );
}
```

## Styling Guidelines

### Using Tailwind CSS

```typescript
// Inline classes
<div className="flex items-center gap-4 p-6 bg-white rounded-lg shadow">
  <h2 className="text-2xl font-bold">Title</h2>
</div>

// With conditional classes
<button
  className={cn(
    'px-4 py-2 rounded',
    isActive ? 'bg-blue-500' : 'bg-gray-300'
  )}
>
  Click me
</button>
```

### Custom Styles

For complex styles, use CSS modules or add to `globals.css`:

```css
/* globals.css */
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: hsl(var(--muted));
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: hsl(var(--primary));
  border-radius: 4px;
}
```

## TypeScript Best Practices

### Define Types

```typescript
// src/types/index.ts

export interface Institution {
  id: string;
  name: string;
  type: 'university' | 'research' | 'corporate';
  location?: {
    city: string;
    country: string;
  };
  metadata?: Record<string, any>;
}

export interface NetworkNode {
  id: string;
  label: string;
  type: string;
  data?: Record<string, any>;
}

export interface NetworkEdge {
  id: string;
  source: string;
  target: string;
  weight?: number;
  label?: string;
}
```

### Use Generic Types

```typescript
// Generic API response wrapper
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

// Usage
const response: ApiResponse<Institution[]> = await api.getInstitutions();
```

## Testing

### Component Testing (To Be Implemented)

```typescript
// __tests__/components/Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/Button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    const { rerender } = render(<Button variant="primary">Primary</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-primary');
    
    rerender(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-secondary');
  });
});
```

## Debugging

### Development Tools

1. **React DevTools**: Browser extension for React debugging
2. **Redux DevTools**: If using Redux for state management
3. **Network Tab**: Monitor API requests and responses
4. **Console Logs**: Use `console.log` for debugging (remove before commit)

### Common Issues

**Issue: API connection refused**
```bash
# Check if backend is running
curl http://localhost:8000/health

# Verify environment variables
cat frontend/.env.local
```

**Issue: TypeScript errors**
```bash
# Run type check
npm run type-check

# Clear Next.js cache
rm -rf .next
npm run dev
```

**Issue: Styling not applied**
```bash
# Rebuild Tailwind
npm run dev  # Tailwind rebuilds automatically
```

## Git Workflow

### Branch Naming

- Feature: `feature/description`
- Bug fix: `fix/description`
- Hotfix: `hotfix/description`
- Documentation: `docs/description`

### Commit Messages

Follow conventional commits:

```
feat: add network visualization component
fix: resolve API timeout issue
docs: update development guide
style: format code with prettier
refactor: simplify API client logic
test: add unit tests for utils
```

### Before Committing

```bash
# Run checks
npm run type-check
npm run lint
npm run build

# Stage changes
git add .
git commit -m "feat: your message"
```

## Performance Optimization

### Code Splitting

```typescript
// Dynamic import for heavy components
const HeavyChart = dynamic(
  () => import('@/components/charts/HeavyChart'),
  { ssr: false }
);
```

### Memoization

```typescript
import { useMemo, useCallback } from 'react';

function ExpensiveComponent({ data }) {
  // Memoize expensive calculations
  const processedData = useMemo(() => {
    return data.map(item => /* expensive operation */);
  }, [data]);

  // Memoize callbacks
  const handleClick = useCallback(() => {
    /* handler logic */
  }, []);

  return <div onClick={handleClick}>{/* render */}</div>;
}
```

### Image Optimization

```typescript
import Image from 'next/image';

<Image
  src="/logo.png"
  alt="Logo"
  width={200}
  height={100}
  priority  // For above-the-fold images
/>
```

## Deployment

### Production Build

```bash
# Build for production
cd frontend
npm run build

# Test production build locally
npm start
```

### Docker Deployment

```bash
# Build and push
docker build -f docker/Dockerfile -t sfm-visualization:latest .
docker push sfm-visualization:latest

# Deploy with docker-compose
docker-compose pull
docker-compose up -d
```

### Environment Variables

Production `.env`:
```env
NEXT_PUBLIC_API_URL=https://api.production.com
SFM_CORE_API_URL=http://sfm-core:8000
NODE_ENV=production
```

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Flow Docs](https://reactflow.dev/learn)
- [Plotly.js Docs](https://plotly.com/javascript/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
