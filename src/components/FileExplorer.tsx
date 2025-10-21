import React, { useState } from 'react';
import { FileNode } from '../types';
import { 
  File, 
  Folder, 
  FolderOpen, 
  Plus, 
  Trash2, 
  Edit2, 
  Check, 
  X 
} from 'lucide-react';

interface FileExplorerProps {
  files: FileNode[];
  activeFileId: string | null;
  onFileSelect: (fileId: string) => void;
  onFileCreate: (parentId: string | null, name: string, type: 'file' | 'folder') => void;
  onFileDelete: (fileId: string) => void;
  onFileRename: (fileId: string, newName: string) => void;
}

const FileExplorer: React.FC<FileExplorerProps> = ({
  files,
  activeFileId,
  onFileSelect,
  onFileCreate,
  onFileDelete,
  onFileRename
}) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [renamingFile, setRenamingFile] = useState<string | null>(null);
  const [newFileName, setNewFileName] = useState('');
  const [showCreateMenu, setShowCreateMenu] = useState<string | null>(null);

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const startRename = (fileId: string, currentName: string) => {
    setRenamingFile(fileId);
    setNewFileName(currentName);
  };

  const confirmRename = () => {
    if (newFileName.trim() && renamingFile) {
      onFileRename(renamingFile, newFileName.trim());
      setRenamingFile(null);
      setNewFileName('');
    }
  };

  const cancelRename = () => {
    setRenamingFile(null);
    setNewFileName('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      confirmRename();
    } else if (e.key === 'Escape') {
      cancelRename();
    }
  };

  const renderFile = (file: FileNode, depth: number = 0) => {
    const isExpanded = expandedFolders.has(file.id);
    const isActive = activeFileId === file.id;
    const isRenaming = renamingFile === file.id;

    return (
      <div key={file.id} className="select-none">
        <div
          className={`file-item flex items-center justify-between group ${
            isActive ? 'active' : ''
          }`}
          style={{ paddingLeft: `${depth * 16 + 8}px` }}
        >
          <div className="flex items-center flex-1 min-w-0">
            {file.type === 'folder' ? (
              <button
                onClick={() => toggleFolder(file.id)}
                className="flex items-center flex-1 min-w-0 text-left"
              >
                {isExpanded ? (
                  <FolderOpen className="w-4 h-4 mr-2 flex-shrink-0" />
                ) : (
                  <Folder className="w-4 h-4 mr-2 flex-shrink-0" />
                )}
                {isRenaming ? (
                  <input
                    type="text"
                    value={newFileName}
                    onChange={(e) => setNewFileName(e.target.value)}
                    onKeyDown={handleKeyPress}
                    onBlur={confirmRename}
                    className="bg-transparent border-none outline-none text-sm flex-1 min-w-0"
                    autoFocus
                  />
                ) : (
                  <span className="truncate">{file.name}</span>
                )}
              </button>
            ) : (
              <button
                onClick={() => onFileSelect(file.id)}
                className="flex items-center flex-1 min-w-0 text-left"
              >
                <File className="w-4 h-4 mr-2 flex-shrink-0" />
                {isRenaming ? (
                  <input
                    type="text"
                    value={newFileName}
                    onChange={(e) => setNewFileName(e.target.value)}
                    onKeyDown={handleKeyPress}
                    onBlur={confirmRename}
                    className="bg-transparent border-none outline-none text-sm flex-1 min-w-0"
                    autoFocus
                  />
                ) : (
                  <span className="truncate">{file.name}</span>
                )}
              </button>
            )}
          </div>

          {!isRenaming && (
            <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {file.type === 'folder' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowCreateMenu(showCreateMenu === file.id ? null : file.id);
                  }}
                  className="p-1 hover:bg-gray-600 rounded"
                  title="Add file/folder"
                >
                  <Plus className="w-3 h-3" />
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  startRename(file.id, file.name);
                }}
                className="p-1 hover:bg-gray-600 rounded"
                title="Rename"
              >
                <Edit2 className="w-3 h-3" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFileDelete(file.id);
                }}
                className="p-1 hover:bg-gray-600 rounded text-red-400"
                title="Delete"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          )}

          {isRenaming && (
            <div className="flex items-center space-x-1">
              <button
                onClick={confirmRename}
                className="p-1 hover:bg-gray-600 rounded text-green-400"
                title="Confirm"
              >
                <Check className="w-3 h-3" />
              </button>
              <button
                onClick={cancelRename}
                className="p-1 hover:bg-gray-600 rounded text-red-400"
                title="Cancel"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        {file.type === 'folder' && isExpanded && file.children && (
          <div>
            {file.children.map((child) => renderFile(child, depth + 1))}
          </div>
        )}

        {file.type === 'folder' && showCreateMenu === file.id && (
          <div
            className="absolute z-10 bg-gray-800 border border-gray-600 rounded shadow-lg"
            style={{ marginLeft: `${(depth + 1) * 16 + 24}px` }}
          >
            <button
              onClick={() => {
                const name = prompt('Enter file name:');
                if (name) {
                  onFileCreate(file.id, name, 'file');
                }
                setShowCreateMenu(null);
              }}
              className="block w-full text-left px-3 py-2 hover:bg-gray-700 text-sm"
            >
              New File
            </button>
            <button
              onClick={() => {
                const name = prompt('Enter folder name:');
                if (name) {
                  onFileCreate(file.id, name, 'folder');
                }
                setShowCreateMenu(null);
              }}
              className="block w-full text-left px-3 py-2 hover:bg-gray-700 text-sm"
            >
              New Folder
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full bg-sidebar-bg text-gray-300">
      <div className="p-3 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Explorer</h3>
          <button
            onClick={() => {
              const name = prompt('Enter file name:');
              if (name) {
                onFileCreate(null, name, 'file');
              }
            }}
            className="p-1 hover:bg-gray-700 rounded"
            title="New File"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="overflow-y-auto h-full">
        {files.map((file) => renderFile(file))}
      </div>
    </div>
  );
};

export default FileExplorer;
