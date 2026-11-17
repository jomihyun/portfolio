import { useEffect, useRef, useState } from 'react';

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['My work', 'work'],
  ['Contact', 'contact'],
];

export default function Header({ scrolled, overAbout }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (isOpen) firstLinkRef.current?.focus();
    else if (wasOpen.current) toggleRef.current?.focus();
    wasOpen.current = isOpen;
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (event, id) => {
    event.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (!element) return;
    const top = id === 'home' ? 0 : element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'smooth' });
    window.history.replaceState(null, '', '#' + id);
  };

  return (
    <header className={['header', scrolled && 'on', overAbout && 'header--about', isOpen && 'header--open'].filter(Boolean).join(' ')} role="banner">
      <div className="header__inner">
        <h1 className="header__logo">
          <a href="#home" aria-label="홈으로 이동" onClick={(event) => navigate(event, 'home')}>JOMIHYUN</a>
        </h1>
        <button ref={toggleRef} className={'header__toggle' + (isOpen ? ' is-active' : '')} type="button"
          aria-label={isOpen ? '메인 메뉴 닫기' : '메인 메뉴 열기'} aria-controls="main-nav" aria-expanded={isOpen}
          aria-haspopup="true" onClick={() => setIsOpen((open) => !open)}>
          <span className="hamburger" aria-hidden="true"><span /><span /><span /></span>
        </button>
        <nav className={'nav' + (isOpen ? ' nav--open' : '')} id="main-nav" aria-label="주요 메뉴">
          <ul className="nav__list">
            {links.map(([label, id], i) => (
              <li className="nav__item" key={id}>
                <a ref={i === 0 ? firstLinkRef : undefined} href={'#' + id}
                   aria-current={i === 0 ? 'page' : undefined}
                   onClick={(event) => navigate(event, id)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={'nav__overlay' + (isOpen ? ' is-active' : '')} aria-hidden="true" onClick={() => setIsOpen(false)} />
    </header>
  );
}
