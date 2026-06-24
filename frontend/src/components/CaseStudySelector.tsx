'use client';

import React, { useState, useCallback } from 'react';
import { CaseStudy } from '@/types/analysis';

interface CaseStudySelectorProps {
  caseStudies: CaseStudy[];
  onCaseStudyChange: (caseStudy: CaseStudy) => void;
  onFileUpload?: (file: File) => void;
  selectedCaseStudyId?: string;
  className?: string;
}

export default function CaseStudySelector({
  caseStudies,
  onCaseStudyChange,
  onFileUpload,
  selectedCaseStudyId,
  className = '',
}: CaseStudySelectorProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleCaseStudyChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const selectedId = event.target.value;
      const caseStudy = caseStudies.find((cs) => cs.id === selectedId);
      if (caseStudy) {
        onCaseStudyChange(caseStudy);
      }
    },
    [caseStudies, onCaseStudyChange]
  );

  const handleFileUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      setUploadError(null);
      setIsUploading(true);

      try {
        // Validate file type
        if (!file.name.endsWith('.json')) {
          throw new Error('Please upload a JSON file');
        }

        // Validate file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
          throw new Error('File size must be less than 10MB');
        }

        if (onFileUpload) {
          onFileUpload(file);
        }
      } catch (error) {
        setUploadError(error instanceof Error ? error.message : 'Upload failed');
      } finally {
        setIsUploading(false);
        // Reset the input
        event.target.value = '';
      }
    },
    [onFileUpload]
  );

  const selectedCaseStudy = caseStudies.find((cs) => cs.id === selectedCaseStudyId);

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <h2 className="text-xl font-bold mb-4">Case Study Selection</h2>

      {/* Dropdown Selector */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select a Case Study
        </label>
        <select
          value={selectedCaseStudyId || ''}
          onChange={handleCaseStudyChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">-- Select a case study --</option>
          {caseStudies.map((cs) => (
            <option key={cs.id} value={cs.id}>
              {cs.name}
            </option>
          ))}
        </select>
      </div>

      {/* Case Study Description */}
      {selectedCaseStudy && (
        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">{selectedCaseStudy.name}</h3>
          <p className="text-sm text-blue-700">{selectedCaseStudy.description}</p>

          <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
            <div className="bg-white px-2 py-1 rounded">
              <span className="text-gray-600">Nodes:</span>{' '}
              <span className="font-semibold">{selectedCaseStudy.network.nodes.length}</span>
            </div>
            <div className="bg-white px-2 py-1 rounded">
              <span className="text-gray-600">Edges:</span>{' '}
              <span className="font-semibold">{selectedCaseStudy.network.edges.length}</span>
            </div>
            {selectedCaseStudy.temporalData && (
              <div className="bg-white px-2 py-1 rounded">
                <span className="text-gray-600">Snapshots:</span>{' '}
                <span className="font-semibold">{selectedCaseStudy.temporalData.length}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* File Upload */}
      {onFileUpload && (
        <div className="border-t border-gray-200 pt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Or Upload Custom Data
          </label>

          <div className="flex items-center gap-3">
            <label className="flex-1 cursor-pointer">
              <div
                className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors ${
                  isUploading
                    ? 'border-blue-300 bg-blue-50'
                    : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                }`}
              >
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                  disabled={isUploading}
                  className="hidden"
                />
                <div className="text-sm text-gray-600">
                  {isUploading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5 text-blue-500"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Uploading...
                    </span>
                  ) : (
                    <>
                      <span className="font-medium text-blue-600">Click to upload</span>
                      <span className="text-gray-500"> or drag and drop</span>
                      <div className="text-xs text-gray-500 mt-1">JSON file (max 10MB)</div>
                    </>
                  )}
                </div>
              </div>
            </label>
          </div>

          {uploadError && (
            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
              {uploadError}
            </div>
          )}

          <div className="mt-3 text-xs text-gray-600">
            <p className="font-semibold mb-1">Expected JSON format:</p>
            <pre className="bg-gray-50 p-2 rounded overflow-x-auto">
              {JSON.stringify(
                {
                  id: 'custom-case',
                  name: 'Custom Case Study',
                  description: 'Description...',
                  network: {
                    nodes: [{ id: '1', name: 'Node 1', type: 'institution' }],
                    edges: [{ id: 'e1', source: '1', target: '2', weight: 0.5, deliveryType: 'instrumental' }],
                  },
                },
                null,
                2
              )}
            </pre>
          </div>
        </div>
      )}

      {/* Predefined Case Studies Info */}
      <div className="mt-6 border-t border-gray-200 pt-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Available Hayden Case Studies:
        </h3>
        <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
          <li>Clean Air Act Implementation</li>
          <li>Nebraska K-12 Education System</li>
          <li>Healthcare Reform Network</li>
          <li>Municipal Water Management</li>
          <li>Synthetic Large Network (500+ nodes)</li>
        </ul>
      </div>
    </div>
  );
}
