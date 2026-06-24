'use client';

import React, { useState } from 'react';
import { NetworkMetrics, CircularCausationCycle, Conflict } from '@/types/analysis';

interface AnalysisPanelProps {
  metrics: NetworkMetrics;
  className?: string;
}

export default function AnalysisPanel({ metrics, className = '' }: AnalysisPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'cycles' | 'conflicts'>('overview');

  return (
    <div className={`bg-white rounded-lg shadow-lg ${className}`}>
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex -mb-px">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'overview'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('cycles')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'cycles'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Circular Causation ({metrics.circularCausationCycles.length})
          </button>
          <button
            onClick={() => setActiveTab('conflicts')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'conflicts'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Conflicts ({metrics.conflicts.length})
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'overview' && <OverviewTab metrics={metrics} />}
        {activeTab === 'cycles' && (
          <CircularCausationTab cycles={metrics.circularCausationCycles} />
        )}
        {activeTab === 'conflicts' && <ConflictsTab conflicts={metrics.conflicts} />}
      </div>
    </div>
  );
}

function OverviewTab({ metrics }: { metrics: NetworkMetrics }) {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Ceremonial Ratio"
          value={`${(metrics.ceremonialRatio * 100).toFixed(1)}%`}
          description="Proportion of ceremonial deliveries"
          color="red"
        />
        <MetricCard
          title="Instrumental Ratio"
          value={`${(metrics.instrumentalRatio * 100).toFixed(1)}%`}
          description="Proportion of instrumental deliveries"
          color="blue"
        />
        <MetricCard
          title="Average Centrality"
          value={metrics.averageCentrality.toFixed(3)}
          description="Mean network centrality score"
          color="purple"
        />
        <MetricCard
          title="Clustering Coefficient"
          value={metrics.clusteringCoefficient.toFixed(3)}
          description="Network clustering measure"
          color="green"
        />
      </div>

      {/* Ceremonial vs Instrumental Balance */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="text-sm font-semibold mb-3">Delivery Type Distribution</h4>
        <div className="relative h-8 bg-white rounded-full overflow-hidden border border-gray-200">
          <div
            className="absolute top-0 left-0 h-full bg-red-500 transition-all"
            style={{ width: `${metrics.ceremonialRatio * 100}%` }}
          />
          <div
            className="absolute top-0 h-full bg-blue-500 transition-all"
            style={{
              left: `${metrics.ceremonialRatio * 100}%`,
              width: `${metrics.instrumentalRatio * 100}%`,
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-2">
          <span>Ceremonial: {(metrics.ceremonialRatio * 100).toFixed(1)}%</span>
          <span>Instrumental: {(metrics.instrumentalRatio * 100).toFixed(1)}%</span>
        </div>
      </div>

      {/* Network Health Indicator */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="text-sm font-semibold mb-3">Network Health Analysis</h4>
        <div className="space-y-2 text-sm">
          <HealthIndicator
            label="Ceremonial/Instrumental Balance"
            value={Math.abs(metrics.ceremonialRatio - metrics.instrumentalRatio)}
            threshold={0.3}
            inverted
          />
          <HealthIndicator
            label="Network Connectivity"
            value={metrics.averageCentrality}
            threshold={0.3}
          />
          <HealthIndicator
            label="Clustering Strength"
            value={metrics.clusteringCoefficient}
            threshold={0.2}
          />
          <HealthIndicator
            label="Conflict Level"
            value={
              metrics.conflicts.reduce((sum, c) => sum + c.severity, 0) /
              Math.max(metrics.conflicts.length, 1)
            }
            threshold={0.5}
            inverted
          />
        </div>
      </div>
    </div>
  );
}

function CircularCausationTab({ cycles }: { cycles: CircularCausationCycle[] }) {
  if (cycles.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No circular causation cycles detected in the current network.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Circular causation cycles represent feedback loops in the institutional network that
        can either reinforce or balance system behavior.
      </p>

      {cycles.map((cycle, idx) => (
        <div
          key={idx}
          className={`border-2 rounded-lg p-4 ${
            cycle.type === 'reinforcing'
              ? 'border-green-300 bg-green-50'
              : 'border-orange-300 bg-orange-50'
          }`}
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <span
                className={`px-2 py-1 rounded text-xs font-semibold ${
                  cycle.type === 'reinforcing'
                    ? 'bg-green-600 text-white'
                    : 'bg-orange-600 text-white'
                }`}
              >
                {cycle.type.toUpperCase()}
              </span>
              <span className="text-sm font-medium text-gray-700">
                Cycle {idx + 1}
              </span>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-600">Strength</div>
              <div className="text-lg font-semibold">
                {cycle.strength.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="mt-3">
            <div className="text-xs text-gray-600 mb-1">Path:</div>
            <div className="flex items-center gap-2 flex-wrap">
              {cycle.path.map((node, nodeIdx) => (
                <React.Fragment key={nodeIdx}>
                  <span className="px-2 py-1 bg-white rounded border border-gray-300 text-sm font-medium">
                    {node}
                  </span>
                  {nodeIdx < cycle.path.length - 1 && (
                    <span className="text-gray-400">→</span>
                  )}
                </React.Fragment>
              ))}
              {cycle.path.length > 0 && (
                <>
                  <span className="text-gray-400">↺</span>
                  <span className="px-2 py-1 bg-white rounded border border-gray-300 text-sm font-medium">
                    {cycle.path[0]}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ConflictsTab({ conflicts }: { conflicts: Conflict[] }) {
  if (conflicts.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No conflicts detected in the current network.
      </div>
    );
  }

  const sortedConflicts = [...conflicts].sort((a, b) => b.severity - a.severity);

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Detected conflicts represent institutional tensions, incompatibilities, or competing
        deliveries that may impede system function.
      </p>

      {sortedConflicts.map((conflict, idx) => (
        <div
          key={idx}
          className={`border-l-4 rounded-r-lg p-4 ${
            conflict.severity > 0.7
              ? 'border-red-500 bg-red-50'
              : conflict.severity > 0.4
              ? 'border-yellow-500 bg-yellow-50'
              : 'border-blue-500 bg-blue-50'
          }`}
        >
          <div className="flex items-start justify-between mb-2">
            <div>
              <span
                className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                  conflict.type === 'delivery'
                    ? 'bg-purple-600 text-white'
                    : conflict.type === 'ceremonial'
                    ? 'bg-red-600 text-white'
                    : 'bg-blue-600 text-white'
                }`}
              >
                {conflict.type.toUpperCase()}
              </span>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-600">Severity</div>
              <div
                className={`text-lg font-semibold ${
                  conflict.severity > 0.7
                    ? 'text-red-600'
                    : conflict.severity > 0.4
                    ? 'text-yellow-600'
                    : 'text-blue-600'
                }`}
              >
                {(conflict.severity * 100).toFixed(0)}%
              </div>
            </div>
          </div>

          <div className="mt-2">
            <div className="text-xs text-gray-600 mb-1">Involved Institutions:</div>
            <div className="flex gap-2 flex-wrap mb-3">
              {conflict.institutions.map((inst, instIdx) => (
                <span
                  key={instIdx}
                  className="px-2 py-1 bg-white rounded border border-gray-300 text-sm"
                >
                  {inst}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-700">{conflict.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function MetricCard({
  title,
  value,
  description,
  color,
}: {
  title: string;
  value: string;
  description: string;
  color: 'red' | 'blue' | 'purple' | 'green';
}) {
  const colorClasses = {
    red: 'bg-red-50 border-red-200 text-red-700',
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    green: 'bg-green-50 border-green-200 text-green-700',
  };

  return (
    <div className={`border rounded-lg p-4 ${colorClasses[color]}`}>
      <div className="text-xs font-medium opacity-75 mb-1">{title}</div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className="text-xs opacity-75">{description}</div>
    </div>
  );
}

function HealthIndicator({
  label,
  value,
  threshold,
  inverted = false,
}: {
  label: string;
  value: number;
  threshold: number;
  inverted?: boolean;
}) {
  const isHealthy = inverted ? value < threshold : value > threshold;

  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-700">{label}</span>
      <div className="flex items-center gap-2">
        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all ${
              isHealthy ? 'bg-green-500' : 'bg-red-500'
            }`}
            style={{ width: `${Math.min(value * 100, 100)}%` }}
          />
        </div>
        <span
          className={`text-xs font-semibold ${
            isHealthy ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {isHealthy ? '✓' : '⚠'}
        </span>
      </div>
    </div>
  );
}
