import React from 'react';
import { 
  Sun, 
  Moon, 
  Save, 
  Play, 
  Settings,
  FolderOpen,
  Download
} from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

interface HeaderProps {
  projectName: string;
  onSave: () => void;
  onNewProject: () => void;
  onLoadProject: () => void;
  onExportProject: () => void;
  autosave: boolean;
  onToggleAutosave: () => void;
}

const Header: React.FC<HeaderProps> = ({
  projectName,
  onSave,
  onNewProject,
  onLoadProject,
  onExportProject,
  autosave,
  onToggleAutosave
}) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="h-12 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
      <div className="flex items-center space-x-4">
        <h1 className="text-lg font-semibold text-white">CipherStudio</h1>
        <span className="text-sm text-gray-400">-</span>
        <span className="text-sm text-gray-300">{projectName}</span>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={onNewProject}
          className="flex items-center space-x-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors"
          title="New Project"
        >
          <FolderOpen className="w-4 h-4" />
          <span>New</span>
        </button>

        <button
          onClick={onLoadProject}
          className="flex items-center space-x-1 px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded text-sm transition-colors"
          title="Load Project"
        >
          <FolderOpen className="w-4 h-4" />
          <span>Load</span>
        </button>

        <button
          onClick={onSave}
          className="flex items-center space-x-1 px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors"
          title="Save Project"
        >
          <Save className="w-4 h-4" />
          <span>Save</span>
        </button>

        <button
          onClick={onExportProject}
          className="flex items-center space-x-1 px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm transition-colors"
          title="Export Project"
        >
          <Download className="w-4 h-4" />
          <span>Export</span>
        </button>

        <div className="w-px h-6 bg-gray-600 mx-2" />

        <button
          onClick={onToggleAutosave}
          className={`flex items-center space-x-1 px-3 py-1 rounded text-sm transition-colors ${
            autosave 
              ? 'bg-green-600 hover:bg-green-700 text-white' 
              : 'bg-gray-600 hover:bg-gray-700 text-white'
          }`}
          title={autosave ? 'Autosave On' : 'Autosave Off'}
        >
          <Play className="w-4 h-4" />
          <span>Auto</span>
        </button>

        <button
          onClick={toggleTheme}
          className="p-2 hover:bg-gray-700 rounded transition-colors"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-yellow-400" />
          ) : (
            <Moon className="w-4 h-4 text-blue-400" />
          )}
        </button>

        <button
          className="p-2 hover:bg-gray-700 rounded transition-colors"
          title="Settings"
        >
          <Settings className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    </div>
  );
};

export default Header;
