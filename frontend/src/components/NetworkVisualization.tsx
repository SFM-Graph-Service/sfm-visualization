'use client';

import React, { useCallback, useState, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
  ConnectionMode,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Institution, Edge as SFMEdge, LayoutAlgorithm } from '@/types/analysis';

interface NetworkVisualizationProps {
  nodes: Institution[];
  edges: SFMEdge[];
  layoutAlgorithm?: LayoutAlgorithm;
  onNodeClick?: (node: Institution) => void;
  className?: string;
}

const NODE_COLORS = {
  actor: '#3b82f6', // blue
  institution: '#10b981', // green
  rule: '#f59e0b', // amber
};

const EDGE_COLORS = {
  ceremonial: '#ef4444', // red
  instrumental: '#3b82f6', // blue
  both: '#8b5cf6', // purple
};

export default function NetworkVisualization({
  nodes: institutions,
  edges: sfmEdges,
  layoutAlgorithm = 'force-directed',
  onNodeClick,
  className = '',
}: NetworkVisualizationProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedDeliveryType, setSelectedDeliveryType] = useState<string>('all');

  // Convert SFM nodes to ReactFlow nodes
  const flowNodes: Node[] = useMemo(() => {
    return institutions
      .filter((inst) => {
        const matchesSearch = inst.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = selectedType === 'all' || inst.type === selectedType;
        return matchesSearch && matchesType;
      })
      .map((inst, index) => {
        const size = inst.centralityScore ? 20 + inst.centralityScore * 50 : 30;
        const position = calculatePosition(index, institutions.length, layoutAlgorithm);

        return {
          id: inst.id,
          type: 'default',
          position,
          data: {
            label: inst.name,
          },
          style: {
            backgroundColor: NODE_COLORS[inst.type],
            color: 'white',
            border: '2px solid #fff',
            borderRadius: '50%',
            width: size,
            height: size,
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4px',
            textAlign: 'center',
            fontWeight: 'bold',
          },
        };
      });
  }, [institutions, searchTerm, selectedType, layoutAlgorithm]);

  // Convert SFM edges to ReactFlow edges
  const flowEdges: Edge[] = useMemo(() => {
    const visibleNodeIds = new Set(flowNodes.map((n) => n.id));

    return sfmEdges
      .filter((edge) => {
        const isVisible = visibleNodeIds.has(edge.source) && visibleNodeIds.has(edge.target);
        const matchesDeliveryType =
          selectedDeliveryType === 'all' || edge.deliveryType === selectedDeliveryType;
        return isVisible && matchesDeliveryType;
      })
      .map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: 'smoothstep',
        animated: edge.weight > 0.7,
        style: {
          stroke: EDGE_COLORS[edge.deliveryType],
          strokeWidth: 1 + edge.weight * 4,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: EDGE_COLORS[edge.deliveryType],
        },
        label: edge.description,
        labelStyle: {
          fontSize: '10px',
          fill: '#666',
        },
      }));
  }, [sfmEdges, flowNodes, selectedDeliveryType]);

  const [nodes, setNodes, onNodesChange] = useNodesState(flowNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(flowEdges);

  // Update nodes and edges when props change
  React.useEffect(() => {
    setNodes(flowNodes);
  }, [flowNodes, setNodes]);

  React.useEffect(() => {
    setEdges(flowEdges);
  }, [flowEdges, setEdges]);

  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      const institution = institutions.find((inst) => inst.id === node.id);
      if (institution && onNodeClick) {
        onNodeClick(institution);
      }
    },
    [institutions, onNodeClick]
  );

  return (
    <div className={`relative w-full h-full ${className}`}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        connectionMode={ConnectionMode.Loose}
        fitView
        attributionPosition="bottom-right"
      >
        <Background />
        <Controls />

        <Panel position="top-left" className="bg-white p-4 rounded-lg shadow-lg space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Nodes
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by name..."
              className="w-64 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Node Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-64 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="actor">Actors</option>
              <option value="institution">Institutions</option>
              <option value="rule">Rules</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Delivery Type
            </label>
            <select
              value={selectedDeliveryType}
              onChange={(e) => setSelectedDeliveryType(e.target.value)}
              className="w-64 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Deliveries</option>
              <option value="ceremonial">Ceremonial</option>
              <option value="instrumental">Instrumental</option>
              <option value="both">Both</option>
            </select>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <div className="text-xs text-gray-600 space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: NODE_COLORS.actor }} />
                <span>Actor</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: NODE_COLORS.institution }} />
                <span>Institution</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: NODE_COLORS.rule }} />
                <span>Rule</span>
              </div>
            </div>
          </div>
        </Panel>

        <Panel position="top-right" className="bg-white p-3 rounded-lg shadow-lg">
          <div className="text-sm text-gray-700">
            <div><strong>Nodes:</strong> {nodes.length}</div>
            <div><strong>Edges:</strong> {edges.length}</div>
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
}

// Calculate node positions based on layout algorithm
function calculatePosition(
  index: number,
  total: number,
  algorithm: LayoutAlgorithm
): { x: number; y: number } {
  const width = 800;
  const height = 600;
  const centerX = width / 2;
  const centerY = height / 2;

  switch (algorithm) {
    case 'circular':
      const angle = (index / total) * 2 * Math.PI;
      const radius = Math.min(width, height) * 0.4;
      return {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };

    case 'grid':
      const cols = Math.ceil(Math.sqrt(total));
      const row = Math.floor(index / cols);
      const col = index % cols;
      return {
        x: 50 + col * (width / cols),
        y: 50 + row * (height / Math.ceil(total / cols)),
      };

    case 'hierarchical':
      const levels = Math.ceil(Math.sqrt(total));
      const level = Math.floor(index / levels);
      const posInLevel = index % levels;
      return {
        x: 50 + posInLevel * (width / levels),
        y: 50 + level * (height / levels),
      };

    case 'force-directed':
    default:
      // Random initial positions for force-directed layout
      // ReactFlow will handle the force simulation
      return {
        x: Math.random() * width,
        y: Math.random() * height,
      };
  }
}
