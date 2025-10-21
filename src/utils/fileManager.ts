import { v4 as uuidv4 } from 'uuid';
import { FileNode, Project } from '../types';

export class FileManager {
  private static instance: FileManager;
  private projects: Map<string, Project> = new Map();

  static getInstance(): FileManager {
    if (!FileManager.instance) {
      FileManager.instance = new FileManager();
    }
    return FileManager.instance;
  }

  createProject(name: string): Project {
    const project: Project = {
      id: uuidv4(),
      name,
      files: [
        {
          id: uuidv4(),
          name: 'src',
          type: 'folder',
          children: [
            {
              id: uuidv4(),
              name: 'App.js',
              type: 'file',
              content: `import React from 'react';

function App() {
  return (
    <div className="App">
      <h1>Welcome to CipherStudio!</h1>
      <p>Start coding your React app here.</p>
    </div>
  );
}

export default App;`,
              parentId: 'src'
            },
            {
              id: uuidv4(),
              name: 'index.js',
              type: 'file',
              content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);`,
              parentId: 'src'
            }
          ]
        },
        {
          id: uuidv4(),
          name: 'package.json',
          type: 'file',
          content: `{
  "name": "my-react-app",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  }
}`
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.projects.set(project.id, project);
    this.saveToLocalStorage();
    return project;
  }

  getProject(projectId: string): Project | undefined {
    return this.projects.get(projectId);
  }

  getAllProjects(): Project[] {
    return Array.from(this.projects.values());
  }

  updateFile(projectId: string, fileId: string, content: string): void {
    const project = this.projects.get(projectId);
    if (!project) return;

    const updateFileContent = (files: FileNode[]): boolean => {
      for (const file of files) {
        if (file.id === fileId) {
          file.content = content;
          return true;
        }
        if (file.children && updateFileContent(file.children)) {
          return true;
        }
      }
      return false;
    };

    if (updateFileContent(project.files)) {
      project.updatedAt = new Date();
      this.saveToLocalStorage();
    }
  }

  createFile(projectId: string, parentId: string | null, name: string, content: string = ''): void {
    const project = this.projects.get(projectId);
    if (!project) return;

    const newFile: FileNode = {
      id: uuidv4(),
      name,
      type: 'file',
      content,
      parentId: parentId || undefined
    };

    if (parentId) {
      const addToParent = (files: FileNode[]): boolean => {
        for (const file of files) {
          if (file.id === parentId) {
            if (!file.children) file.children = [];
            file.children.push(newFile);
            return true;
          }
          if (file.children && addToParent(file.children)) {
            return true;
          }
        }
        return false;
      };
      addToParent(project.files);
    } else {
      project.files.push(newFile);
    }

    project.updatedAt = new Date();
    this.saveToLocalStorage();
  }

  createFolder(projectId: string, parentId: string | null, name: string): void {
    const project = this.projects.get(projectId);
    if (!project) return;

    const newFolder: FileNode = {
      id: uuidv4(),
      name,
      type: 'folder',
      children: [],
      parentId: parentId || undefined
    };

    if (parentId) {
      const addToParent = (files: FileNode[]): boolean => {
        for (const file of files) {
          if (file.id === parentId) {
            if (!file.children) file.children = [];
            file.children.push(newFolder);
            return true;
          }
          if (file.children && addToParent(file.children)) {
            return true;
          }
        }
        return false;
      };
      addToParent(project.files);
    } else {
      project.files.push(newFolder);
    }

    project.updatedAt = new Date();
    this.saveToLocalStorage();
  }

  deleteFile(projectId: string, fileId: string): void {
    const project = this.projects.get(projectId);
    if (!project) return;

    const removeFile = (files: FileNode[]): boolean => {
      for (let i = 0; i < files.length; i++) {
        if (files[i].id === fileId) {
          files.splice(i, 1);
          return true;
        }
        if (files[i].children && removeFile(files[i].children!)) {
          return true;
        }
      }
      return false;
    };

    if (removeFile(project.files)) {
      project.updatedAt = new Date();
      this.saveToLocalStorage();
    }
  }

  renameFile(projectId: string, fileId: string, newName: string): void {
    const project = this.projects.get(projectId);
    if (!project) return;

    const renameFile = (files: FileNode[]): boolean => {
      for (const file of files) {
        if (file.id === fileId) {
          file.name = newName;
          return true;
        }
        if (file.children && renameFile(file.children)) {
          return true;
        }
      }
      return false;
    };

    if (renameFile(project.files)) {
      project.updatedAt = new Date();
      this.saveToLocalStorage();
    }
  }

  findFile(projectId: string, fileId: string): FileNode | null {
    const project = this.projects.get(projectId);
    if (!project) return null;

    const findFileRecursive = (files: FileNode[]): FileNode | null => {
      for (const file of files) {
        if (file.id === fileId) return file;
        if (file.children) {
          const found = findFileRecursive(file.children);
          if (found) return found;
        }
      }
      return null;
    };

    return findFileRecursive(project.files);
  }

  private saveToLocalStorage(): void {
    const projectsData = Array.from(this.projects.values());
    localStorage.setItem('cipherstudio_projects', JSON.stringify(projectsData));
  }

  loadFromLocalStorage(): void {
    const stored = localStorage.getItem('cipherstudio_projects');
    if (stored) {
      try {
        const projectsData = JSON.parse(stored);
        this.projects.clear();
        projectsData.forEach((project: Project) => {
          this.projects.set(project.id, project);
        });
      } catch (error) {
        console.error('Failed to load projects from localStorage:', error);
      }
    }
  }
}
