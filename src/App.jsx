import { Routes, Route, Link } from 'react-router-dom';
import { Sparkles, FileText, LayoutTemplate, Github } from 'lucide-react';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Portfolio from './pages/Portfolio';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors">
            <Sparkles className="w-6 h-6" />
            <span className="font-heading font-bold text-xl tracking-tight">ResumeAI</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link to="/builder" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              <FileText className="w-4 h-4" />
              Builder
            </Link>
            <Link to="/portfolio" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              <LayoutTemplate className="w-4 h-4" />
              Portfolio
            </Link>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>
      </main>

      <footer className="bg-white border-t border-gray-200 py-8 mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} ResumeAI — AI Resume & Portfolio Builder. Completely Free & Open Source.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
