# CipherStudio - Browser-Based React IDE

A modern, browser-based React IDE built with React, TypeScript, Monaco Editor, and Sandpack. Create, edit, and run React projects directly in your browser with a clean, intuitive interface.

## 🚀 Features

### Core Features
- **File Management**: Create, delete, rename files and folders
- **Code Editor**: Monaco Editor with syntax highlighting and IntelliSense
- **Live Preview**: Real-time React rendering using Sandpack
- **Project Persistence**: Save and load projects using localStorage
- **Modern UI**: Clean, responsive interface with Tailwind CSS

### Advanced Features
- **Dark/Light Theme**: Toggle between themes with system preference detection
- **Autosave**: Automatic saving with configurable toggle
- **Project Export**: Export projects as JSON files
- **File Explorer**: Intuitive file tree with context menus
- **Keyboard Shortcuts**: Standard editor shortcuts (Ctrl+S, etc.)

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Editor**: Monaco Editor (VS Code editor)
- **Preview**: Sandpack (CodeSandbox runtime)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cipherstudio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── CodeEditor.tsx   # Monaco Editor wrapper
│   ├── FileExplorer.tsx # File tree component
│   ├── Header.tsx      # Top navigation bar
│   └── LivePreview.tsx  # Sandpack preview
├── hooks/              # Custom React hooks
│   └── useTheme.ts     # Theme management
├── types/              # TypeScript type definitions
│   └── index.ts        # Core types
├── utils/              # Utility functions
│   └── fileManager.ts  # File system management
├── App.tsx             # Main application component
├── index.tsx           # Application entry point
└── index.css           # Global styles
```

## 🎯 Usage

### Creating a New Project
1. Click "New" in the header to create a new project
2. Enter a project name when prompted
3. Start editing files in the file explorer

### File Management
- **Create Files**: Right-click in file explorer or use the "+" button
- **Create Folders**: Use the context menu in file explorer
- **Rename**: Click the edit icon next to any file/folder
- **Delete**: Click the trash icon next to any file/folder

### Code Editing
- Select any file from the file explorer to start editing
- Monaco Editor provides full VS Code-like experience
- Syntax highlighting for JavaScript, TypeScript, CSS, HTML, and more
- IntelliSense and auto-completion

### Live Preview
- The preview panel automatically updates as you type
- Supports React components with hot reloading
- Full React ecosystem support

### Project Management
- **Save**: Manual save with Ctrl+S or the Save button
- **Autosave**: Toggle automatic saving in the header
- **Load**: Load existing projects from localStorage
- **Export**: Download projects as JSON files

## 🎨 Customization

### Themes
- Toggle between light and dark themes
- System preference detection
- Theme persistence across sessions

### Editor Settings
- Font family and size
- Line height and spacing
- Bracket pair colorization
- Minimap and scroll behavior

## 🔧 Development

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Adding New Features

1. **File Types**: Extend the `getLanguageFromFileName` function in `CodeEditor.tsx`
2. **Themes**: Add new themes in `useTheme.ts` hook
3. **Shortcuts**: Add keyboard shortcuts in the Monaco Editor configuration
4. **File Operations**: Extend the `FileManager` class for new file operations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Connect your repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `build`
3. Deploy automatically on push

### Environment Variables
No environment variables required for basic functionality.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - The code editor
- [Sandpack](https://sandpack.codesandbox.io/) - The preview runtime
- [Tailwind CSS](https://tailwindcss.com/) - The styling framework
- [Lucide React](https://lucide.dev/) - The icon library

## 📞 Support

For support, email support@cipherstudio.dev or create an issue in the repository.
