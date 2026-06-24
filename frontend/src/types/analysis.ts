export interface Institution {
  id: string;
  name: string;
  type: 'actor' | 'institution' | 'rule';
  centralityScore?: number;
  description?: string;
}

export interface Edge {
  id: string;
  source: string;
  target: string;
  weight: number;
  deliveryType: 'ceremonial' | 'instrumental' | 'both';
  description?: string;
}

export interface NetworkData {
  nodes: Institution[];
  edges: Edge[];
}

export interface DeliveryMatrix {
  institutions: string[];
  matrix: number[][];
  descriptions?: string[][];
}

export interface TemporalSnapshot {
  timestamp: number;
  label: string;
  network: NetworkData;
  metrics: NetworkMetrics;
}

export interface NetworkMetrics {
  ceremonialRatio: number;
  instrumentalRatio: number;
  averageCentrality: number;
  clusteringCoefficient: number;
  circularCausationCycles: CircularCausationCycle[];
  conflicts: Conflict[];
}

export interface CircularCausationCycle {
  path: string[];
  strength: number;
  type: 'reinforcing' | 'balancing';
}

export interface Conflict {
  institutions: string[];
  type: 'delivery' | 'ceremonial' | 'power';
  severity: number;
  description: string;
}

export interface CaseStudy {
  id: string;
  name: string;
  description: string;
  network: NetworkData;
  temporalData?: TemporalSnapshot[];
  deliveryMatrix?: DeliveryMatrix;
  metrics?: NetworkMetrics;
}

export type LayoutAlgorithm = 'force-directed' | 'hierarchical' | 'circular' | 'grid';
