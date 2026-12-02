
import Navbar from './components/Navbar';
import Home from './pages/Home';

import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />

        <section
          id="projects"
          className="projects-placeholder"
        >
          <p>02 / ILLUMINATION</p>
          <h2>Projects</h2>
          <span>The next chapter of the voyage.</span>
        </section>
      </main>
    </>
  );
}

export default App;
