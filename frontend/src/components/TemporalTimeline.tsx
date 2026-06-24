'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { TemporalSnapshot } from '@/types/analysis';

// Dynamically import Plot to avoid SSR issues
// Using createPlotlyComponent factory pattern to work with Next.js
const Plot = dynamic(
  () =>
    import('react-plotly.js/factory').then((mod) => {
      const Plotly = require('plotly.js-dist-min');
      return mod.default(Plotly);
    }),
  { ssr: false }
) as any;

interface TemporalTimelineProps {
  snapshots: TemporalSnapshot[];
  onSnapshotChange?: (snapshot: TemporalSnapshot) => void;
  className?: string;
}

export default function TemporalTimeline({
  snapshots,
  onSnapshotChange,
  className = '',
}: TemporalTimelineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1000); // ms per frame

  const currentSnapshot = snapshots[currentIndex];

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= snapshots.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, playbackSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, snapshots.length]);

  // Notify parent of snapshot changes
  useEffect(() => {
    if (onSnapshotChange && currentSnapshot) {
      onSnapshotChange(currentSnapshot);
    }
  }, [currentIndex, currentSnapshot, onSnapshotChange]);

  const handlePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const handleReset = useCallback(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, snapshots.length - 1));
    setIsPlaying(false);
  }, [snapshots.length]);

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
    setIsPlaying(false);
  }, []);

  // Prepare time series data for metrics
  const metricsData = React.useMemo(() => {
    const timestamps = snapshots.map((s) => new Date(s.timestamp));
    const ceremonialRatios = snapshots.map((s) => s.metrics.ceremonialRatio);
    const instrumentalRatios = snapshots.map((s) => s.metrics.instrumentalRatio);
    const centralityScores = snapshots.map((s) => s.metrics.averageCentrality);

    return {
      timestamps,
      ceremonialRatios,
      instrumentalRatios,
      centralityScores,
    };
  }, [snapshots]);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Playback Controls */}
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>

          <button
            onClick={handlePlayPause}
            className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 font-semibold"
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === snapshots.length - 1}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Next →
          </button>

          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
          >
            ⟲ Reset
          </button>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Speed:</label>
            <select
              value={playbackSpeed}
              onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value={2000}>0.5x</option>
              <option value={1000}>1x</option>
              <option value={500}>2x</option>
              <option value={250}>4x</option>
            </select>
          </div>
        </div>

        {/* Timeline Slider */}
        <div className="mt-4">
          <input
            type="range"
            min={0}
            max={snapshots.length - 1}
            value={currentIndex}
            onChange={(e) => {
              setCurrentIndex(Number(e.target.value));
              setIsPlaying(false);
            }}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>{snapshots[0]?.label || 'Start'}</span>
            <span className="font-semibold text-blue-600">
              {currentSnapshot?.label || `Step ${currentIndex + 1}`}
            </span>
            <span>{snapshots[snapshots.length - 1]?.label || 'End'}</span>
          </div>
        </div>
      </div>

      {/* Current Snapshot Info */}
      {currentSnapshot && (
        <div className="bg-white p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-2">
            {currentSnapshot.label}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-gray-600">Nodes</div>
              <div className="text-xl font-semibold">
                {currentSnapshot.network.nodes.length}
              </div>
            </div>
            <div>
              <div className="text-gray-600">Edges</div>
              <div className="text-xl font-semibold">
                {currentSnapshot.network.edges.length}
              </div>
            </div>
            <div>
              <div className="text-gray-600">Ceremonial Ratio</div>
              <div className="text-xl font-semibold">
                {(currentSnapshot.metrics.ceremonialRatio * 100).toFixed(1)}%
              </div>
            </div>
            <div>
              <div className="text-gray-600">Avg Centrality</div>
              <div className="text-xl font-semibold">
                {currentSnapshot.metrics.averageCentrality.toFixed(3)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Time Series Charts */}
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <h3 className="text-lg font-semibold mb-4">Metrics Over Time</h3>

        <Plot
          data={[
            {
              x: metricsData.timestamps,
              y: metricsData.ceremonialRatios,
              type: 'scatter',
              mode: 'lines+markers',
              name: 'Ceremonial Ratio',
              line: { color: '#ef4444', width: 2 },
              marker: { size: 6 },
            },
            {
              x: metricsData.timestamps,
              y: metricsData.instrumentalRatios,
              type: 'scatter',
              mode: 'lines+markers',
              name: 'Instrumental Ratio',
              line: { color: '#3b82f6', width: 2 },
              marker: { size: 6 },
            },
          ]}
          layout={{
            title: 'Ceremonial vs Instrumental Ratios',
            xaxis: { title: 'Time' },
            yaxis: { title: 'Ratio', range: [0, 1] },
            showlegend: true,
            height: 300,
            shapes: [
              {
                type: 'line',
                x0: metricsData.timestamps[currentIndex],
                x1: metricsData.timestamps[currentIndex],
                y0: 0,
                y1: 1,
                line: {
                  color: '#10b981',
                  width: 2,
                  dash: 'dash',
                },
              },
            ],
          }}
          config={{ responsive: true }}
          className="w-full"
        />

        <Plot
          data={[
            {
              x: metricsData.timestamps,
              y: metricsData.centralityScores,
              type: 'scatter',
              mode: 'lines+markers',
              name: 'Average Centrality',
              line: { color: '#8b5cf6', width: 2 },
              marker: { size: 6 },
              fill: 'tozeroy',
            },
          ]}
          layout={{
            title: 'Network Centrality Evolution',
            xaxis: { title: 'Time' },
            yaxis: { title: 'Average Centrality' },
            showlegend: true,
            height: 300,
            shapes: [
              {
                type: 'line',
                x0: metricsData.timestamps[currentIndex],
                x1: metricsData.timestamps[currentIndex],
                y0: 0,
                y1: Math.max(...metricsData.centralityScores),
                line: {
                  color: '#10b981',
                  width: 2,
                  dash: 'dash',
                },
              },
            ],
          }}
          config={{ responsive: true }}
          className="w-full mt-4"
        />
      </div>
    </div>
  );
}
