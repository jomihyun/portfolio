import Header from './components/Header.jsx';
import Experience from './components/Experience.jsx';
import { Home, About, Works, Contact } from './components/Sections.jsx';
import usePortfolioAnimations from './hooks/usePortfolioAnimations.js';

export default function App() {
  usePortfolioAnimations();

  return (
    <>
      <a href="#main-content" className="skip-link">본문으로 바로가기</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Home />
        <Works />
        <About />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
