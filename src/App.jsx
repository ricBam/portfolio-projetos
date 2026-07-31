import { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Home from './pages/Home.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <HashRouter>
      <div className="min-h-screen bg-surface">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Abrir menu"
          className="fixed top-6 left-6 z-20 w-11 h-11 rounded-lg bg-surface-alt border border-white/10 flex items-center justify-center lg:hidden"
        >
          <span className="block w-5 h-0.5 bg-ink relative before:content-[''] before:absolute before:w-5 before:h-0.5 before:bg-ink before:-translate-y-1.5 after:content-[''] after:absolute after:w-5 after:h-0.5 after:bg-ink after:translate-y-1.5" />
        </button>

        <Sidebar isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

        <main className="lg:pl-[268px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projeto/:slug" element={<ProjectDetailPage />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;
