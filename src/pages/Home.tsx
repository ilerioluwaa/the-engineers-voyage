
import { useRef, useEffect } from 'react';

import ShipWheel from '../components/ShipWheel';
import OceanWaves from '../components/OceanWaves';

import { createHomeAnimations } from
  '../animations/homeAnimations';

import { ArrowDown } from 'lucide-react';

import '../styles/Home.css';

function Home() {
  const homeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!homeRef.current) {
      return;
    }

    const cleanup = createHomeAnimations(
      homeRef.current
    );

    return cleanup;
  }, []);

  return (
    <section
      ref={homeRef}
      id="home"
      className="home-page"
    >

      <div className="wheel-container">
        <ShipWheel />
      </div>

      <div className="hero-introduction">

        <p className="voyage-label">
          THE ENGINEER'S VOYAGE
        </p>

        <h1 className="hero-name">
          <span>Sʜᴀʟᴏᴍ</span>
          <span>Oʟúᴋúɴʟé</span>
        </h1>

        <p className="hero-specialization">
          SOFTWARE · SYSTEMS · SECURITY
        </p>

        <p className="hero-motto">
          Rooted in heritage. Driven by curiosity.
          Guided by purpose.
        </p>

      </div>

      <OceanWaves />

      <a
        href="#projects"
        className="scroll-indicator"
        onClick={(event) => {
          event.preventDefault();

          document
            .getElementById('projects')
            ?.scrollIntoView({
              behavior: window.matchMedia(
                '(prefers-reduced-motion: reduce)'
              ).matches ? 'auto' : 'smooth',
            });
        }}
      >
        <span>SCROLL TO SET SAIL</span>
        <ArrowDown size={20} />
      </a>

    </section>
  );
}

export default Home;
