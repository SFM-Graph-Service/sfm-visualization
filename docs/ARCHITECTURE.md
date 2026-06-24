# SFM Visualization Architecture

## Overview

The SFM Visualization frontend is built with Next.js 14+ and provides interactive visualizations for institutional analysis data from the SFM Core API.

## Technology Stack

### Core Framework
- **Next.js 14+**: React framework with App Router for modern web applications
- **TypeScript**: Type-safe development with strong typing
- **React 18**: UI component library with concurrent features

### Visualization Libraries
- **React Flow**: Interactive network graph visualization
  - Node-based graph rendering
  - Custom node and edge components
  - Pan, zoom, and interaction controls
  
- **Plotly.js**: Rich data visualization library
  - Charts, graphs, and analytics
  - Interactive plots
  - Statistical visualizations

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **CSS Variables**: Theme customization support
- **PostCSS**: CSS processing and optimization

### API Integration
- **Axios**: HTTP client for API requests
- **Request/Response Interceptors**: Error handling and authentication

## Project Structure

```
frontend/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── ui/          # Reusable UI components
│   │   ├── charts/      # Chart components (Plotly)
│   │   └── network/     # Network graph components (React Flow)
│   ├── lib/             # Utility functions
│   │   ├── api.ts       # API client configuration
│   │   └── utils.ts     # Helper functions
│   └── types/           # TypeScript definitions
│       └── index.ts     # Common types
├── public/              # Static assets
├── package.json         # Dependencies
├── next.config.js       # Next.js configuration
├── tsconfig.json        # TypeScript configuration
└── tailwind.config.js   # Tailwind configuration
```

## Key Features

### 1. Network Visualization
- Interactive institutional network graphs
- Custom node rendering based on institution type
- Edge weights and relationships
- Pan, zoom, and selection controls
- Export capabilities

### 2. Data Analytics
- Time series analysis
- Statistical charts
- Distribution plots
- Comparative visualizations
- Interactive filtering

### 3. API Integration
- RESTful API client with Axios
- Automatic error handling
- Request/response interceptors
- Environment-based configuration
- Type-safe API responses

### 4. Responsive Design
- Mobile-first approach
- Tailwind CSS utility classes
- Adaptive layouts
- Touch-friendly controls

## Configuration

### Environment Variables

The application uses environment variables for configuration:

- `NEXT_PUBLIC_API_URL`: Public-facing API URL (exposed to browser)
- `SFM_CORE_API_URL`: Server-side API URL
- `NODE_ENV`: Environment mode (development/production)

### Build Configuration

**next.config.js** includes:
- Standalone output for Docker deployment
- Environment variable exposure
- Webpack configuration for Plotly.js
- Server and public runtime config

### TypeScript Configuration

**tsconfig.json** features:
- Strict type checking
- Path aliases (`@/*`)
- Next.js plugin integration
- ES2020 target with modern features

## Development Workflow

### Local Development
1. Install dependencies: `npm install`
2. Configure environment: Copy `.env.example` to `.env.local`
3. Start dev server: `npm run dev`
4. Access at: http://localhost:3000

### Type Checking
- Run type check: `npm run type-check`
- Automatic checking in IDE with TypeScript LSP

### Linting
- ESLint with Next.js rules
- Run: `npm run lint`

### Building
- Development: `npm run dev`
- Production build: `npm run build`
- Production server: `npm start`

## Docker Deployment

### Multi-Stage Build
1. **Base**: Node 20 Alpine image
2. **Dependencies**: Install npm packages
3. **Builder**: Build Next.js application
4. **Runner**: Minimal production image

### Optimization Strategies
- Standalone output mode
- Layer caching for faster builds
- Minimal production image size
- Non-root user for security

## API Client Design

### Axios Configuration
```typescript
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' }
});
```

### Interceptors
- **Request**: Add authentication tokens
- **Response**: Handle errors and logging

### Type Safety
- Generic types for API responses
- Error type definitions
- Domain-specific interfaces

## Performance Considerations

### Next.js Optimizations
- Automatic code splitting
- Image optimization
- Font optimization
- Static generation where possible

### Visualization Performance
- Lazy loading for heavy components
- Debounced interactions
- Memoization of expensive calculations
- Virtual scrolling for large datasets

### Build Optimizations
- Tree shaking
- Minification
- Compression
- Asset optimization

## Security

### Best Practices
- Non-root Docker user
- Environment variable isolation
- HTTPS in production
- Input validation
- XSS prevention via React

### Headers
- Disabled `X-Powered-By`
- Content Security Policy (to be added)
- CORS configuration

## Future Enhancements

### Planned Features
1. Real-time updates via WebSocket
2. Advanced filtering and search
3. Export to various formats
4. User authentication
5. Customizable dashboards
6. Saved views and preferences

### Technical Improvements
1. Server-side rendering for SEO
2. Progressive Web App (PWA)
3. Offline support
4. Performance monitoring
5. Error tracking integration
6. A/B testing framework

## Testing Strategy

### Unit Tests
- Component testing with React Testing Library
- Utility function tests
- API client tests

### Integration Tests
- API integration tests
- Component interaction tests
- End-to-end user flows

### Visual Regression
- Snapshot testing
- Visual diff testing
- Responsive design validation

## Monitoring and Observability

### Metrics to Track
- Page load times
- API response times
- Error rates
- User interactions
- Resource usage

### Tools (To Be Integrated)
- Application Performance Monitoring (APM)
- Error tracking (e.g., Sentry)
- Analytics (e.g., Google Analytics)
- Real User Monitoring (RUM)

## Contributing

### Code Style
- TypeScript strict mode
- ESLint configuration
- Prettier for formatting
- Conventional commits

### Pull Request Process
1. Create feature branch
2. Implement changes with tests
3. Run type check and lint
4. Build and test locally
5. Submit PR with description
6. Address review feedback

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Flow Documentation](https://reactflow.dev/)
- [Plotly.js Documentation](https://plotly.com/javascript/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
