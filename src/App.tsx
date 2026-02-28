import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { StateSummary } from './components/StateSummary';
import { ReactParser } from './utils/reactParser';
import { ComponentAnalysis } from './types';

function App() {
  const [analysis, setAnalysis] = useState<ComponentAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const fileContent = await file.text();
      const result = ReactParser.parseComponent(fileContent, file.name);

      if (result.success && result.analysis) {
        setAnalysis(result.analysis);
      } else {
        setError(result.error || 'Failed to parse component');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-react-blue rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.23 2.75c-1.99 0-3.61 1.61-3.61 3.6 0 .31.04.61.12.9L9 8.7c-.57-.35-1.25-.57-1.99-.57-2.12 0-3.84 1.72-3.84 3.84 0 .75.22 1.47.61 2.08l-1.1.87c-.39-.39-1.03-.39-1.42 0-.39.39-.39 1.03 0 1.42l2.95 2.95c.2.2.45.29.71.29s.51-.1.71-.29c.39-.39.39-1.03 0-1.42l-1.1-.87c.61-.39 1.33-.61 2.08-.61 2.12 0 3.84-1.72 3.84-3.84 0-.74-.22-1.42-.57-1.99l1.45-1.74c.29.08.59.12.9.12 1.99 0 3.6-1.61 3.6-3.61S16.22 2.75 14.23 2.75z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">React State Inspector</h1>
                <p className="text-sm text-gray-500">Upload React components → Get AI-ready state summaries</p>
              </div>
            </div>

            {analysis && (
              <button
                onClick={handleReset}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200"
              >
                Upload New File
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!analysis && !error && (
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Eliminate AI Context Switching
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stop juggling screenshots and manual explanations. Upload your React component
              and get an AI-friendly summary of its state structure in seconds.
            </p>
          </div>
        )}

        {/* File Upload */}
        {!analysis && !error && (
          <div className="mb-8">
            <FileUpload onFileSelect={handleFileSelect} loading={loading} />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <div>
                  <h3 className="text-sm font-medium text-red-800">Parse Error</h3>
                  <p className="text-sm text-red-600 mt-1">{error}</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="mt-3 px-4 py-2 bg-red-100 text-red-800 text-sm rounded-lg hover:bg-red-200 transition-colors duration-200"
              >
                Try Another File
              </button>
            </div>
          </div>
        )}

        {/* Analysis Results */}
        {analysis && (
          <div className="mb-8">
            <StateSummary analysis={analysis} />
          </div>
        )}

        {/* Features */}
        {!analysis && !error && (
          <div className="mt-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Instant Analysis</h3>
                <p className="text-sm text-gray-600">
                  Parse React components in seconds, not minutes of manual explanation
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">100% Private</h3>
                <p className="text-sm text-gray-600">
                  All processing happens in your browser - your code never leaves your device
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">AI-Optimized</h3>
                <p className="text-sm text-gray-600">
                  Generated summaries are formatted perfectly for Claude, GPT, and other AI assistants
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            Built by{' '}
            <a href="https://github.com/YDP-Chris" className="text-react-blue hover:underline">
              YDP
            </a>{' '}
            • Open source on{' '}
            <a href="#" className="text-react-blue hover:underline">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;