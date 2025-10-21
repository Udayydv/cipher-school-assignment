import React from 'react';
import { Sandpack } from '@codesandbox/sandpack-react';
import { FileNode } from '../types';

interface LivePreviewProps {
  files: FileNode[];
  activeFileId: string | null;
}

const LivePreview: React.FC<LivePreviewProps> = ({ files, activeFileId }) => {
  // Convert our file structure to Sandpack format
  const getSandpackFiles = (): Record<string, string> => {
    const sandpackFiles: Record<string, string> = {};
    
    const processFiles = (fileList: FileNode[], path: string = '') => {
      fileList.forEach(file => {
        const fullPath = path ? `${path}/${file.name}` : file.name;
        
        if (file.type === 'file' && file.content) {
          sandpackFiles[fullPath] = file.content;
        }
        
        if (file.children) {
          processFiles(file.children, fullPath);
        }
      });
    };
    
    processFiles(files);
    return sandpackFiles;
  };

  const sandpackFiles = getSandpackFiles();
  
  // Find the main entry point
  const getEntryFile = (): string => {
    if (sandpackFiles['src/index.js']) return 'src/index.js';
    if (sandpackFiles['src/index.tsx']) return 'src/index.tsx';
    if (sandpackFiles['index.js']) return 'index.js';
    if (sandpackFiles['index.tsx']) return 'index.tsx';
    return Object.keys(sandpackFiles).find(key => key.includes('index')) || Object.keys(sandpackFiles)[0] || 'src/App.js';
  };

  const entryFile = getEntryFile();

  return (
    <div className="h-full w-full bg-white">
      <Sandpack
        template="react"
        files={sandpackFiles}
        options={{
          showNavigator: false,
          showRefreshButton: true,
          showTabs: true,
          showLineNumbers: true,
          editorHeight: '100%',
          editorWidthPercentage: 50,
          autorun: true,
          autoReload: true,
        }}
        customSetup={{
          dependencies: {
            'react': '^18.2.0',
            'react-dom': '^18.2.0',
            'react-scripts': '^5.0.1'
          }
        }}
        theme="light"
      />
    </div>
  );
};

export default LivePreview;
