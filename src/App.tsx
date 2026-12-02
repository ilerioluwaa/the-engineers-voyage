
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Architecture from './pages/Architecture';
import Resume from './pages/Resume';
import GitHub from './pages/GitHub';
import Contact from './pages/Contact';

import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Home />

        <Projects />

        <Skills />

        <Architecture />

        <Resume />

        <GitHub />

        <Contact />
      </main>
    </div>
  );
}

export default App;
