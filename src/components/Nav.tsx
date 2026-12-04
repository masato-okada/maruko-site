import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { company, nav } from '../data/content';
import './Nav.css';

type Props = { onPhoto?: boolean };

export default function Nav({ onPhoto }: Props) {
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  const light = onPhoto && !past && !open;

  return (
    <header className={`nav ${light ? 'nav--light' : ''} ${past ? 'nav--past' : ''}`}>
      <div className="wrap nav__row">
        <Link to="/" className="nav__brand">
          <span className="nav__mark" aria-hidden="true" />
          <span>{company.name}</span>
        </Link>

        <nav className="nav__links" aria-label="サイト内">
          <ul>
            {nav.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link to="/contact" className={`btn nav__cta ${light ? 'btn--on-photo' : 'btn--primary'}`}>
          相談する
        </Link>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="menu" className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <ul className="wrap">
          {nav.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                {n.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a href={`mailto:${company.mail}`} className="menu__mail">
              {company.mail}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
