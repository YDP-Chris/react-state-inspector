import React from 'react';
import { ComponentAnalysis } from '../types';
import { ExportButtons } from './ExportButtons';

interface StateSummaryProps {
  analysis: ComponentAnalysis;
}

export const StateSummary: React.FC<StateSummaryProps> = ({ analysis }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-lg shadow-md">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Analysis Complete</h2>
            <p className="text-sm text-gray-500 mt-1">
              Found {analysis.stateVariables.length} state variable{analysis.stateVariables.length !== 1 ? 's' : ''} in {analysis.filename}
            </p>
          </div>
          <ExportButtons content={analysis.summary} filename={analysis.filename} />
        </div>
      </div>

      <div className="p-6">
        {/* Component Info */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-700 mb-2">Component Information</h3>
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-600">Name:</span>{' '}
                <span className="text-gray-800">{analysis.componentName}</span>
              </div>
              <div>
                <span className="font-medium text-gray-600">File:</span>{' '}
                <span className="text-gray-800">{analysis.filename}</span>
              </div>
            </div>
          </div>
        </div>

        {/* State Variables */}
        {analysis.stateVariables.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-700 mb-3">State Variables</h3>
            <div className="space-y-3">
              {analysis.stateVariables.map((stateVar, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-lg font-medium text-react-blue">
                      {stateVar.name}
                    </span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {stateVar.type}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Type:</span> {stateVar.dataType}
                    </div>
                    <div>
                      <span className="font-medium">Initial:</span> {stateVar.initialValue}
                    </div>
                    {stateVar.setter && (
                      <div>
                        <span className="font-medium">Setter:</span> {stateVar.setter}()
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Custom Hooks */}
        {analysis.customHooks.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-700 mb-3">Custom Hooks</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex flex-wrap gap-2">
                {analysis.customHooks.map((hook, index) => (
                  <span key={index} className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full font-mono">
                    {hook}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AI-Ready Summary */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-700 mb-3">AI-Ready Summary</h3>
          <div className="code-block">
            {analysis.summary}
          </div>
        </div>

        {/* No State Found */}
        {analysis.stateVariables.length === 0 && analysis.customHooks.length === 0 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L5.232 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h4 className="text-lg font-medium text-gray-700 mb-2">No State Detected</h4>
            <p className="text-gray-500">
              This component doesn't appear to use useState, useReducer, or custom hooks.
              It might be a presentational component or use other state management patterns.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};