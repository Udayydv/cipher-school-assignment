import React, { useState, useEffect, useCallback } from 'react';
import { FileManager } from './utils/fileManager';
import { FileNode, Project, EditorState } from './types';
import Header from './components/Header';
import FileExplorer from './components/FileExplorer';
import CodeEditor from './components/CodeEditor';
import LivePreview from './components/LivePreview';
import { useTheme } from './hooks/useTheme';

const App: React.FC = () => {
  const { theme } = useTheme();
  const fileManager = FileManager.getInstance();
  
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [activeFileContent, setActiveFileContent] = useState<string>('');
  const [editorState, setEditorState] = useState<EditorState>({
    activeFileId: null,
    theme: 'dark',
    autosave: true
  });
  const [isLoading, setIsLoading] = useState(true);

  // Find the first file in the project structure
  const findFirstFile = (files: FileNode[]): FileNode | null => {
    for (const file of files) {
      if (file.type === 'file') {
        return file;
      }
      if (file.children) {
        const found = findFirstFile(file.children);
        if (found) return found;
      }
    }
    return null;
  };

  // Initialize app
  useEffect(() => {
    // Load projects from localStorage
    fileManager.loadFromLocalStorage();
    
    // Create a default project if none exist
    const projects = fileManager.getAllProjects();
    if (projects.length === 0) {
      const newProject = fileManager.createProject('My First Project');
      setCurrentProject(newProject);
      if (newProject.files.length > 0) {
        const firstFile = findFirstFile(newProject.files);
        if (firstFile) {
          setActiveFileId(firstFile.id);
          setActiveFileContent(firstFile.content || '');
        }
      }
    } else {
      // Load the most recent project
      const mostRecent = projects.sort((a, b) => 
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      )[0];
      setCurrentProject(mostRecent);
    }
    
    setIsLoading(false);
  }, [fileManager]);

  // Handle file selection
  const handleFileSelect = useCallback((fileId: string) => {
    if (!currentProject) return;
    
    const file = fileManager.findFile(currentProject.id, fileId);
    if (file && file.type === 'file') {
      setActiveFileId(fileId);
      setActiveFileContent(file.content || '');
      setEditorState(prev => ({ ...prev, activeFileId: fileId }));
    }
  }, [currentProject, fileManager]);

  // Handle file content changes
  const handleFileContentChange = useCallback((content: string) => {
    if (!currentProject || !activeFileId) return;
    
    setActiveFileContent(content);
    fileManager.updateFile(currentProject.id, activeFileId, content);
    
    // Update current project state
    setCurrentProject(prev => prev ? { ...prev, updatedAt: new Date() } : null);
  }, [currentProject, activeFileId, fileManager]);

  // Handle file creation
  const handleFileCreate = useCallback((parentId: string | null, name: string, type: 'file' | 'folder') => {
    if (!currentProject) return;
    
    if (type === 'file') {
      fileManager.createFile(currentProject.id, parentId, name);
    } else {
      fileManager.createFolder(currentProject.id, parentId, name);
    }
    
    // Refresh current project
    const updatedProject = fileManager.getProject(currentProject.id);
    if (updatedProject) {
      setCurrentProject(updatedProject);
    }
  }, [currentProject, fileManager]);

  // Handle file deletion
  const handleFileDelete = useCallback((fileId: string) => {
    if (!currentProject) return;
    
    if (activeFileId === fileId) {
      setActiveFileId(null);
      setActiveFileContent('');
    }
    
    fileManager.deleteFile(currentProject.id, fileId);
    
    // Refresh current project
    const updatedProject = fileManager.getProject(currentProject.id);
    if (updatedProject) {
      setCurrentProject(updatedProject);
    }
  }, [currentProject, activeFileId, fileManager]);

  // Handle file rename
  const handleFileRename = useCallback((fileId: string, newName: string) => {
    if (!currentProject) return;
    
    fileManager.renameFile(currentProject.id, fileId, newName);
    
    // Refresh current project
    const updatedProject = fileManager.getProject(currentProject.id);
    if (updatedProject) {
      setCurrentProject(updatedProject);
    }
  }, [currentProject, fileManager]);

  // Handle save
  const handleSave = useCallback(() => {
    if (!currentProject || !activeFileId) return;
    
    fileManager.updateFile(currentProject.id, activeFileId, activeFileContent);
    console.log('Project saved!');
  }, [currentProject, activeFileId, activeFileContent, fileManager]);

  // Handle new project
  const handleNewProject = useCallback(() => {
    const projectName = prompt('Enter project name:') || 'Untitled Project';
    const newProject = fileManager.createProject(projectName);
    setCurrentProject(newProject);
    setActiveFileId(null);
    setActiveFileContent('');
  }, [fileManager]);

  // Handle load project
  const handleLoadProject = useCallback(() => {
    const projects = fileManager.getAllProjects();
    if (projects.length === 0) {
      alert('No projects found. Create a new project first.');
      return;
    }
    
    const projectNames = projects.map(p => p.name);
    const selectedName = prompt(`Available projects:\n${projectNames.join('\n')}\n\nEnter project name to load:`);
    
    if (selectedName) {
      const project = projects.find(p => p.name === selectedName);
      if (project) {
        setCurrentProject(project);
        setActiveFileId(null);
        setActiveFileContent('');
      } else {
        alert('Project not found!');
      }
    }
  }, [fileManager]);

  // Handle export project
  const handleExportProject = useCallback(() => {
    if (!currentProject) return;
    
    const dataStr = JSON.stringify(currentProject, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${currentProject.name}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }, [currentProject]);

  // Handle autosave toggle
  const handleToggleAutosave = useCallback(() => {
    setEditorState(prev => ({ ...prev, autosave: !prev.autosave }));
  }, []);

  // Autosave effect
  useEffect(() => {
    if (!editorState.autosave || !activeFileId || !activeFileContent) return;
    
    const timeoutId = setTimeout(() => {
      handleFileContentChange(activeFileContent);
    }, 1000);
    
    return () => clearTimeout(timeoutId);
  }, [activeFileContent, editorState.autosave, handleFileContentChange, activeFileId]);

  if (isLoading) {
    return (
      <div className="h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading CipherStudio...</div>
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Welcome to CipherStudio</h1>
          <button
            onClick={handleNewProject}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-lg"
          >
            Create Your First Project
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-screen flex flex-col ${theme === 'dark' ? 'dark' : ''}`}>
      <Header
        projectName={currentProject.name}
        onSave={handleSave}
        onNewProject={handleNewProject}
        onLoadProject={handleLoadProject}
        onExportProject={handleExportProject}
        autosave={editorState.autosave}
        onToggleAutosave={handleToggleAutosave}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* File Explorer */}
        <div className="w-64 sidebar flex-shrink-0">
          <FileExplorer
            files={currentProject.files}
            activeFileId={activeFileId}
            onFileSelect={handleFileSelect}
            onFileCreate={handleFileCreate}
            onFileDelete={handleFileDelete}
            onFileRename={handleFileRename}
          />
        </div>
        
        {/* Editor and Preview */}
        <div className="flex-1 flex">
          {/* Code Editor */}
          <div className="flex-1 editor-container">
            {activeFileId ? (
              <CodeEditor
                value={activeFileContent}
                onChange={handleFileContentChange}
                language="javascript"
              />
            ) : (
              <div className="h-full flex items-center justify-center bg-gray-800 text-gray-400">
                <div className="text-center">
                  <div className="text-4xl mb-4">📝</div>
                  <div className="text-lg">Select a file to start editing</div>
                </div>
              </div>
            )}
          </div>
          
          {/* Live Preview */}
          <div className="w-1/2 preview-container">
            <LivePreview
              files={currentProject.files}
              activeFileId={activeFileId}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;