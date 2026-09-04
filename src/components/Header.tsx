import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { company, nav } from '../data/content';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  return (
    <>
      <motion.header
        className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <div className="header__inner container">
          <Link to="/" className="header__brand" aria-label={`${company.name} トップページ`}>
            <span className="header__mark">
              <svg viewBox="0 0 64 64" width="36" height="36" aria-hidden="true">
                <circle cx="32" cy="32" r="17" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="32" cy="32" r="7" fill="currentColor" />
                <circle cx="32" cy="15" r="2.6" fill="currentColor" />
                <circle cx="46.7" cy="40.5" r="2.6" fill="currentColor" />
                <circle cx="17.3" cy="40.5" r="2.6" fill="currentColor" />
              </svg>
            </span>
            <span className="header__name">
              <strong>{company.name}</strong>
              <small className="en">{company.nameEn}</small>
            </span>
          </Link>

          <nav className="header__nav" aria-label="グローバルナビゲーション">
            <ul>
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                    <span className="header__nav-label">{n.label}</span>
                    <span className="header__nav-en en">{n.en}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Link to="/contact" className="header__cta btn btn--primary">
            お問い合わせ
            <svg className="btn__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>

          <button
            className={`header__burger ${open ? 'is-open' : ''}`}
            aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid-bg" />
            <ul className="mobile-menu__list">
              {nav.map((n, i) => (
                <motion.li
                  key={n.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                    <span className="mobile-menu__index en">0{i + 1}</span>
                    <span className="mobile-menu__label">{n.label}</span>
                    <span className="mobile-menu__en en">{n.en}</span>
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="mobile-menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              <p className="en">{company.tagline}</p>
              <a href={`mailto:${company.mail}`}>{company.mail}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
