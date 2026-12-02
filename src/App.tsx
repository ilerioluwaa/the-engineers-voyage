
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Projects from './pages/Projects';

import './App.css';

function App() {
  return (
    <div className="app">

      {/* Global navigation */}
      <Navbar />

      {/* Portfolio chapters */}
      <main className="main-content">

        {/* Prologue — Navigation */}
        <Home />

        {/* Chapter 01 — Illumination */}
        <Projects />

      </main>

    </div>
  );
}

export default App;
