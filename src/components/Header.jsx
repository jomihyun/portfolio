const links = [
  ['work', '#work'],
  ['about', '#about'],
  ['career', '#experience'],
  ['contact', '#contact'],
];

export default function Header() {
  return (
    <header className="header" id="top">
      <div className="shell header__inner">
        <a className="header__logo" href="#top" aria-label="조미현 포트폴리오 처음으로">
          <span className="header__mark" aria-hidden="true" />
          JOMIHYUN
        </a>
        <nav aria-label="주요 메뉴">
          <ul className="nav__list">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={href === '#contact' ? 'nav__contact' : undefined}>
                  {label}{href === '#contact' && <span aria-hidden="true">↗</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
