'use client';

import React, { useState, useMemo } from 'react';
import { DeliveryMatrix } from '@/types/analysis';

interface MatrixHeatmapProps {
  matrix: DeliveryMatrix;
  onCellClick?: (row: number, col: number, value: number) => void;
  className?: string;
}

export default function MatrixHeatmap({
  matrix,
  onCellClick,
  className = '',
}: MatrixHeatmapProps) {
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);

  // Calculate color scale
  const { minValue, maxValue } = useMemo(() => {
    let min = Infinity;
    let max = -Infinity;

    matrix.matrix.forEach((row) => {
      row.forEach((value) => {
        if (value < min) min = value;
        if (value > max) max = value;
      });
    });

    return { minValue: min, maxValue: max };
  }, [matrix]);

  const getColor = (value: number): string => {
    if (maxValue === minValue) return 'rgb(255, 255, 255)';

    // Normalize value between 0 and 1
    const normalized = (value - minValue) / (maxValue - minValue);

    // Color scale: white (0) -> light blue -> dark blue (1)
    const r = Math.floor(255 * (1 - normalized * 0.8));
    const g = Math.floor(255 * (1 - normalized * 0.5));
    const b = 255;

    return `rgb(${r}, ${g}, ${b})`;
  };

  const handleCellClick = (row: number, col: number, value: number) => {
    setSelectedCell({ row, col });
    if (onCellClick) {
      onCellClick(row, col, value);
    }
  };

  const cellSize = useMemo(() => {
    const maxSize = 60;
    const minSize = 30;
    const size = Math.max(minSize, Math.min(maxSize, 600 / matrix.institutions.length));
    return size;
  }, [matrix.institutions.length]);

  return (
    <div className={`relative ${className}`}>
      <div className="overflow-auto max-h-[600px] max-w-full">
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 bg-gray-100 p-2 sticky top-0 left-0 z-20" />
              {matrix.institutions.map((inst, idx) => (
                <th
                  key={idx}
                  className="border border-gray-300 bg-gray-100 p-2 text-xs font-semibold sticky top-0 z-10"
                  style={{ minWidth: `${cellSize}px` }}
                >
                  <div className="transform -rotate-45 whitespace-nowrap origin-bottom-left">
                    {inst}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.institutions.map((rowInst, rowIdx) => (
              <tr key={rowIdx}>
                <th
                  className="border border-gray-300 bg-gray-100 p-2 text-xs font-semibold text-right sticky left-0 z-10"
                  style={{ minWidth: `${cellSize}px` }}
                >
                  {rowInst}
                </th>
                {matrix.matrix[rowIdx].map((value, colIdx) => {
                  const isHovered =
                    hoveredCell?.row === rowIdx && hoveredCell?.col === colIdx;
                  const isSelected =
                    selectedCell?.row === rowIdx && selectedCell?.col === colIdx;

                  return (
                    <td
                      key={colIdx}
                      className={`border border-gray-300 text-center text-xs cursor-pointer transition-all ${
                        isHovered ? 'ring-2 ring-blue-500 ring-inset' : ''
                      } ${
                        isSelected ? 'ring-2 ring-green-500 ring-inset' : ''
                      }`}
                      style={{
                        backgroundColor: getColor(value),
                        width: `${cellSize}px`,
                        height: `${cellSize}px`,
                      }}
                      onMouseEnter={() => setHoveredCell({ row: rowIdx, col: colIdx })}
                      onMouseLeave={() => setHoveredCell(null)}
                      onClick={() => handleCellClick(rowIdx, colIdx, value)}
                      title={
                        matrix.descriptions?.[rowIdx]?.[colIdx] ||
                        `${rowInst} → ${matrix.institutions[colIdx]}: ${value.toFixed(2)}`
                      }
                    >
                      {value.toFixed(2)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tooltip for hovered cell */}
      {hoveredCell && (
        <div className="mt-4 p-4 bg-white border border-gray-300 rounded-lg shadow-lg">
          <div className="text-sm">
            <div className="font-semibold mb-2">
              {matrix.institutions[hoveredCell.row]} →{' '}
              {matrix.institutions[hoveredCell.col]}
            </div>
            <div className="text-gray-700">
              <strong>Delivery Strength:</strong>{' '}
              {matrix.matrix[hoveredCell.row][hoveredCell.col].toFixed(3)}
            </div>
            {matrix.descriptions?.[hoveredCell.row]?.[hoveredCell.col] && (
              <div className="mt-2 text-gray-600">
                {matrix.descriptions[hoveredCell.row][hoveredCell.col]}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-4 flex items-center gap-4">
        <div className="text-sm font-semibold">Delivery Strength:</div>
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-48 rounded">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className="flex-1"
                style={{
                  backgroundColor: getColor(
                    minValue + ((maxValue - minValue) * idx) / 9
                  ),
                }}
              />
            ))}
          </div>
          <div className="text-xs text-gray-600 flex justify-between w-48">
            <span>{minValue.toFixed(2)}</span>
            <span>{maxValue.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Summary stats */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm space-y-1">
          <div>
            <strong>Matrix Size:</strong> {matrix.institutions.length} ×{' '}
            {matrix.institutions.length}
          </div>
          <div>
            <strong>Value Range:</strong> {minValue.toFixed(3)} to {maxValue.toFixed(3)}
          </div>
          <div>
            <strong>Average Delivery:</strong>{' '}
            {(
              matrix.matrix.flat().reduce((a, b) => a + b, 0) /
              (matrix.institutions.length * matrix.institutions.length)
            ).toFixed(3)}
          </div>
        </div>
      </div>
    </div>
  );
}
