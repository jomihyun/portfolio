import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import Header from './components/Header.jsx';
import { Home, About, Works, Contact } from './components/Sections.jsx';
import usePortfolioAnimations from './hooks/usePortfolioAnimations.js';
import upImage from '../images/up.png';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [overAbout, setOverAbout] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  usePortfolioAnimations();

  useEffect(() => {
    const update = () => {
      const about = document.getElementById('about');
      const header = document.querySelector('.header');
      const top = window.scrollY;
      setScrolled(top > (header?.offsetHeight || 0));
      if (!about) return;
      const aboutTop = about.getBoundingClientRect().top + top;
      const aboutBottom = aboutTop + about.offsetHeight;
      setShowBackToTop(top > aboutTop);
      const midpoint = top + window.innerHeight / 2;
      setOverAbout(midpoint >= aboutTop && midpoint <= aboutBottom);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const moveCursor = (event) => {
      gsap.to('#cursor', { duration: 0.5, x: event.clientX, y: event.clientY, ease: 'power3.out', overwrite: 'auto' });
    };
    document.addEventListener('mousemove', moveCursor);
    return () => document.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div className="loading-bar"><span className="loading-bar__progress" /></div>
      <a href="#main-content" className="skip-link">본문으로 바로가기</a>
      <Header scrolled={scrolled} overAbout={overAbout} />
      <main className="main" id="main-content">
        <Home />
        <About />
        <Works />
      </main>
      <Contact />
      <button type="button" className={'arrow-up' + (showBackToTop ? ' on' : '')}
        aria-label="맨 위로 이동" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <img src={upImage} alt="" />
      </button>
      <span id="cursor" aria-hidden="true" />
    </>
  );
}
