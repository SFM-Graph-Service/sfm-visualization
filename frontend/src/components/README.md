# Social Fabric Matrix Visualization Components

React components for visualizing institutional analysis graphs from the sfm-core backend.

## Components

### NetworkVisualization

Main network graph component using ReactFlow for interactive network visualization.

**Features:**
- Interactive zoom and pan controls
- Node sizing based on centrality scores
- Edge thickness proportional to delivery weight
- Color coding by node type (actor/institution/rule)
- Search and filter functionality
- Multiple layout algorithms:
  - Force-directed (default)
  - Hierarchical
  - Circular
  - Grid

**Props:**
```typescript
interface NetworkVisualizationProps {
  nodes: Institution[];              // Array of institution nodes
  edges: Edge[];                      // Array of delivery edges
  layoutAlgorithm?: LayoutAlgorithm;  // 'force-directed' | 'hierarchical' | 'circular' | 'grid'
  onNodeClick?: (node: Institution) => void;
  className?: string;
}
```

**Usage:**
```tsx
import { NetworkVisualization } from '@/components';

<NetworkVisualization
  nodes={caseStudy.network.nodes}
  edges={caseStudy.network.edges}
  layoutAlgorithm="force-directed"
  onNodeClick={(node) => console.log('Clicked:', node.name)}
/>
```

**Color Scheme:**
- Actors: Blue (#3b82f6)
- Institutions: Green (#10b981)
- Rules: Amber (#f59e0b)
- Ceremonial edges: Red (#ef4444)
- Instrumental edges: Blue (#3b82f6)
- Both: Purple (#8b5cf6)

---

### MatrixHeatmap

Delivery matrix heat map visualization showing N×N institutional relationships.

**Features:**
- Color-coded cells by delivery strength (white to dark blue)
- Hover tooltips with cell details
- Click handler for detailed views
- Automatic scaling legend
- Summary statistics
- Responsive sizing based on matrix dimensions

**Props:**
```typescript
interface MatrixHeatmapProps {
  matrix: DeliveryMatrix;
  onCellClick?: (row: number, col: number, value: number) => void;
  className?: string;
}

interface DeliveryMatrix {
  institutions: string[];
  matrix: number[][];
  descriptions?: string[][];
}
```

**Usage:**
```tsx
import { MatrixHeatmap } from '@/components';

<MatrixHeatmap
  matrix={deliveryMatrix}
  onCellClick={(row, col, value) => {
    console.log(`Cell [${row}, ${col}]: ${value}`);
  }}
/>
```

---

### TemporalTimeline

Animated timeline for visualizing institutional evolution over time.

**Features:**
- Play/pause/reset controls
- Variable playback speed (0.5x to 4x)
- Interactive timeline slider
- Time series charts using Plotly.js:
  - Ceremonial vs Instrumental ratios
  - Network centrality evolution
- Current snapshot indicator
- Snapshot metadata display

**Props:**
```typescript
interface TemporalTimelineProps {
  snapshots: TemporalSnapshot[];
  onSnapshotChange?: (snapshot: TemporalSnapshot) => void;
  className?: string;
}
```

**Usage:**
```tsx
import { TemporalTimeline } from '@/components';

<TemporalTimeline
  snapshots={caseStudy.temporalData}
  onSnapshotChange={(snapshot) => {
    console.log('Current time:', snapshot.timestamp);
    updateNetwork(snapshot.network);
  }}
/>
```

---

### AnalysisPanel

Display panel for institutional analysis metrics and findings.

**Features:**
- Three-tab interface:
  - **Overview**: Key metrics, ceremonial/instrumental balance, network health
  - **Circular Causation**: Feedback loops (reinforcing/balancing cycles)
  - **Conflicts**: Institutional tensions and incompatibilities
- Visual health indicators
- Color-coded severity levels
- Detailed descriptions

**Props:**
```typescript
interface AnalysisPanelProps {
  metrics: NetworkMetrics;
  className?: string;
}
```

**Usage:**
```tsx
import { AnalysisPanel } from '@/components';

<AnalysisPanel metrics={caseStudy.metrics} />
```

**Metrics Displayed:**
- Ceremonial ratio
- Instrumental ratio
- Average centrality
- Clustering coefficient
- Circular causation cycles (with path visualization)
- Conflicts (categorized by type and severity)

---

### CaseStudySelector

Dropdown selector for Hayden case studies with file upload capability.

**Features:**
- Dropdown selection of predefined case studies
- Case study metadata display
- File upload for custom JSON data
- Upload validation (file type, size)
- Loading states
- Sample JSON format documentation

**Props:**
```typescript
interface CaseStudySelectorProps {
  caseStudies: CaseStudy[];
  onCaseStudyChange: (caseStudy: CaseStudy) => void;
  onFileUpload?: (file: File) => void;
  selectedCaseStudyId?: string;
  className?: string;
}
```

**Usage:**
```tsx
import { CaseStudySelector } from '@/components';
import { sampleCaseStudies } from '@/data/sampleCaseStudies';

<CaseStudySelector
  caseStudies={sampleCaseStudies}
  selectedCaseStudyId={currentCaseStudy?.id}
  onCaseStudyChange={(caseStudy) => setCurrentCaseStudy(caseStudy)}
  onFileUpload={async (file) => {
    const data = await parseJSONFile(file);
    loadCustomCaseStudy(data);
  }}
/>
```

**Included Case Studies:**
1. Clean Air Act Implementation
2. Nebraska K-12 Education System
3. Healthcare Reform Network
4. Municipal Water Management
5. Synthetic Large Network (500+ nodes)

---

## Type Definitions

All TypeScript interfaces are defined in `/src/types/analysis.ts`:

- `Institution` - Network node
- `Edge` - Delivery relationship
- `NetworkData` - Complete network structure
- `DeliveryMatrix` - N×N delivery matrix
- `TemporalSnapshot` - Point-in-time network state
- `NetworkMetrics` - Analysis results
- `CircularCausationCycle` - Feedback loop
- `Conflict` - Institutional tension
- `CaseStudy` - Complete case study data
- `LayoutAlgorithm` - Layout type union

## Sample Data

Sample case studies are provided in `/src/data/sampleCaseStudies.ts` for development and testing.

## Styling

All components use Tailwind CSS for styling. The color scheme follows institutional analysis conventions:

- **Ceremonial**: Red tones (warnings, non-productive activities)
- **Instrumental**: Blue tones (productive, goal-oriented activities)
- **Mixed/Both**: Purple tones
- **Health indicators**: Green (healthy) / Red (problematic)

## Dependencies

- `reactflow` (^11.11.0) - Network visualization
- `plotly.js` (^2.30.0) - Time series charts
- `react-plotly.js` (^2.6.0) - Plotly React wrapper
- `tailwindcss` (^3.4.1) - Styling
- `next` (^14.2.0) - React framework

## Integration Example

```tsx
'use client';

import { useState } from 'react';
import {
  NetworkVisualization,
  MatrixHeatmap,
  TemporalTimeline,
  AnalysisPanel,
  CaseStudySelector,
} from '@/components';
import { sampleCaseStudies } from '@/data/sampleCaseStudies';
import { CaseStudy } from '@/types/analysis';

export default function AnalysisPage() {
  const [caseStudy, setCaseStudy] = useState<CaseStudy>(sampleCaseStudies[0]);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <CaseStudySelector
        caseStudies={sampleCaseStudies}
        selectedCaseStudyId={caseStudy.id}
        onCaseStudyChange={setCaseStudy}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[600px]">
          <NetworkVisualization
            nodes={caseStudy.network.nodes}
            edges={caseStudy.network.edges}
            layoutAlgorithm="force-directed"
          />
        </div>

        <AnalysisPanel metrics={caseStudy.metrics} />
      </div>

      {caseStudy.deliveryMatrix && (
        <MatrixHeatmap matrix={caseStudy.deliveryMatrix} />
      )}

      {caseStudy.temporalData && (
        <TemporalTimeline snapshots={caseStudy.temporalData} />
      )}
    </div>
  );
}
```

## Backend Integration

To integrate with the sfm-core backend:

1. Create an API service to fetch analysis data:

```typescript
// src/services/api.ts
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function fetchCaseStudy(id: string) {
  const response = await axios.get(`${API_BASE_URL}/api/case-studies/${id}`);
  return response.data;
}

export async function analyzeNetwork(networkData: NetworkData) {
  const response = await axios.post(`${API_BASE_URL}/api/analyze`, networkData);
  return response.data;
}
```

2. Use in components with SWR or React Query for data fetching:

```typescript
import useSWR from 'swr';
import { fetchCaseStudy } from '@/services/api';

function AnalysisPage() {
  const { data, error } = useSWR('clean-air-act', fetchCaseStudy);

  if (error) return <div>Error loading case study</div>;
  if (!data) return <div>Loading...</div>;

  return <NetworkVisualization nodes={data.network.nodes} edges={data.network.edges} />;
}
```

## Performance Considerations

- **Large networks**: Use the synthetic large network case study to test performance
- **ReactFlow** automatically virtualizes nodes for better performance
- **Matrix heatmap** uses CSS transforms for rotation labels
- **Temporal timeline** uses dynamic imports to avoid SSR issues with Plotly
- All components are optimized with `useMemo` and `useCallback`

## Accessibility

- All interactive elements have keyboard support
- Color is not the only means of conveying information (text labels included)
- Semantic HTML structure with proper headings
- ARIA labels on controls

## Future Enhancements

- Export visualizations as PNG/SVG
- 3D network visualization option
- Real-time collaborative analysis
- Diff view for comparing temporal snapshots
- Advanced filtering and query builder
- Integration with graph databases (Neo4j)
