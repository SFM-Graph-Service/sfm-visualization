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
import { CaseStudy, Institution, TemporalSnapshot } from '@/types/analysis';

export default function ExamplePage() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy>(sampleCaseStudies[0]);
  const [selectedNode, setSelectedNode] = useState<Institution | null>(null);
  const [currentSnapshot, setCurrentSnapshot] = useState<TemporalSnapshot | null>(null);

  const handleCaseStudyChange = (caseStudy: CaseStudy) => {
    setSelectedCaseStudy(caseStudy);
    setSelectedNode(null);
    setCurrentSnapshot(null);
  };

  const handleNodeClick = (node: Institution) => {
    setSelectedNode(node);
    console.log('Selected node:', node);
  };

  const handleFileUpload = async (file: File) => {
    try {
      const text = await file.text();
      const data = JSON.parse(text);

      // Validate the structure
      if (!data.network || !data.network.nodes || !data.network.edges) {
        throw new Error('Invalid case study format');
      }

      setSelectedCaseStudy(data as CaseStudy);
      alert(`Successfully loaded: ${data.name || 'Custom Case Study'}`);
    } catch (error) {
      console.error('Error loading file:', error);
      alert(`Failed to load file: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  // Use temporal snapshot data if available, otherwise use base network
  const displayNetwork = currentSnapshot
    ? currentSnapshot.network
    : selectedCaseStudy.network;

  const displayMetrics = currentSnapshot
    ? currentSnapshot.metrics
    : (selectedCaseStudy.metrics || {
        ceremonialRatio: 0,
        instrumentalRatio: 0,
        averageCentrality: 0,
        clusteringCoefficient: 0,
        circularCausationCycles: [],
        conflicts: [],
      });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-gray-900">
            Social Fabric Matrix Visualization
          </h1>
          <p className="text-gray-600 mt-1">
            Interactive institutional analysis and network visualization
          </p>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="space-y-8">
          {/* Case Study Selector */}
          <CaseStudySelector
            caseStudies={sampleCaseStudies}
            selectedCaseStudyId={selectedCaseStudy.id}
            onCaseStudyChange={handleCaseStudyChange}
            onFileUpload={handleFileUpload}
          />

          {/* Selected Node Info */}
          {selectedNode && (
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Selected Node</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <div>
                  <span className="text-blue-700 font-medium">Name:</span>{' '}
                  {selectedNode.name}
                </div>
                <div>
                  <span className="text-blue-700 font-medium">Type:</span>{' '}
                  {selectedNode.type}
                </div>
                <div>
                  <span className="text-blue-700 font-medium">Centrality:</span>{' '}
                  {selectedNode.centralityScore?.toFixed(3) || 'N/A'}
                </div>
                <div>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    Clear Selection
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Main Visualization Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Network Visualization */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gray-100 px-4 py-3 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Network Graph
                </h2>
              </div>
              <div className="h-[600px]">
                <NetworkVisualization
                  nodes={displayNetwork.nodes}
                  edges={displayNetwork.edges}
                  layoutAlgorithm="force-directed"
                  onNodeClick={handleNodeClick}
                />
              </div>
            </div>

            {/* Analysis Panel */}
            <div className="h-[600px] overflow-auto">
              <AnalysisPanel metrics={displayMetrics} />
            </div>
          </div>

          {/* Delivery Matrix */}
          {selectedCaseStudy.deliveryMatrix && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Delivery Matrix
                </h2>
                <p className="text-sm text-gray-600">
                  Institutional delivery strengths between actors
                </p>
              </div>
              <MatrixHeatmap
                matrix={selectedCaseStudy.deliveryMatrix}
                onCellClick={(row, col, value) => {
                  console.log(`Matrix cell clicked: [${row}, ${col}] = ${value}`);
                }}
              />
            </div>
          )}

          {/* Temporal Timeline */}
          {selectedCaseStudy.temporalData && selectedCaseStudy.temporalData.length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Temporal Evolution
                </h2>
                <p className="text-sm text-gray-600">
                  Institutional network changes over time
                </p>
              </div>
              <TemporalTimeline
                snapshots={selectedCaseStudy.temporalData}
                onSnapshotChange={(snapshot) => {
                  setCurrentSnapshot(snapshot);
                  setSelectedNode(null);
                }}
              />
            </div>
          )}

          {/* Footer Info */}
          <div className="bg-gray-100 rounded-lg p-6 text-sm text-gray-600">
            <h3 className="font-semibold text-gray-900 mb-2">About This Demo</h3>
            <p className="mb-2">
              This demonstration showcases the Social Fabric Matrix visualization components
              for institutional analysis based on F. Gregory Hayden&apos;s work in evolutionary
              institutional economics.
            </p>
            <p>
              <strong>Key Concepts:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>
                <strong>Ceremonial deliveries</strong> (red): Status-quo reinforcing,
                non-productive institutional relationships
              </li>
              <li>
                <strong>Instrumental deliveries</strong> (blue): Problem-solving,
                productive institutional relationships
              </li>
              <li>
                <strong>Circular causation cycles</strong>: Feedback loops that can
                reinforce or balance system behavior
              </li>
              <li>
                <strong>Institutional conflicts</strong>: Tensions arising from
                incompatible deliveries or power structures
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
