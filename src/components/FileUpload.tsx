import React, { useCallback, useState } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  loading: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, loading }) => {
  const [dragOver, setDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    const reactFile = files.find(file =>
      file.name.endsWith('.js') ||
      file.name.endsWith('.jsx') ||
      file.name.endsWith('.ts') ||
      file.name.endsWith('.tsx')
    );

    if (reactFile) {
      onFileSelect(reactFile);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`upload-area ${dragOver ? 'dragover' : ''} ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !loading && document.getElementById('file-input')?.click()}
      >
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-react-blue rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.23 2.75c-1.99 0-3.61 1.61-3.61 3.6 0 .31.04.61.12.9L9 8.7c-.57-.35-1.25-.57-1.99-.57-2.12 0-3.84 1.72-3.84 3.84 0 .75.22 1.47.61 2.08l-1.1.87c-.39-.39-1.03-.39-1.42 0-.39.39-.39 1.03 0 1.42l2.95 2.95c.2.2.45.29.71.29s.51-.1.71-.29c.39-.39.39-1.03 0-1.42l-1.1-.87c.61-.39 1.33-.61 2.08-.61 2.12 0 3.84-1.72 3.84-3.84 0-.74-.22-1.42-.57-1.99l1.45-1.74c.29.08.59.12.9.12 1.99 0 3.6-1.61 3.6-3.61S16.22 2.75 14.23 2.75z"/>
            </svg>
          </div>

          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              {loading ? 'Analyzing Component...' : 'Upload React Component'}
            </h3>
            <p className="text-gray-500 mb-4">
              Drag & drop your React file here, or click to browse
            </p>
            <p className="text-sm text-gray-400">
              Supports: .js, .jsx, .ts, .tsx files
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
            </svg>
            <span>100% client-side - your code never leaves your browser</span>
          </div>
        </div>

        <input
          id="file-input"
          type="file"
          accept=".js,.jsx,.ts,.tsx"
          onChange={handleFileInput}
          className="hidden"
          disabled={loading}
        />
      </div>
    </div>
  );
};