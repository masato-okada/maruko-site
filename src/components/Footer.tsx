import { Link } from 'react-router-dom';
import { company, nav } from '../data/content';
import Reveal from './Reveal';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="grid-bg" />
      <div className="container footer__inner">
        <Reveal className="footer__brand">
          <p className="footer__name">
            {company.name}
            <span className="en">{company.nameEn}</span>
          </p>
          <p className="footer__tagline">{company.tagline}</p>
          <address className="footer__address">
            {company.address}
            <br />
            TEL. {company.tel}　MAIL. <a href={`mailto:${company.mail}`}>{company.mail}</a>
          </address>
        </Reveal>

        <Reveal className="footer__nav" delay={0.1}>
          <p className="footer__heading en">Menu</p>
          <ul>
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="footer__nav" delay={0.2}>
          <p className="footer__heading en">Services</p>
          <ul>
            <li>
              <Link to="/services#design-management">設計マネジメント</Link>
            </li>
            <li>
              <Link to="/services#design-consulting">設計コンサルティング</Link>
            </li>
            <li>
              <Link to="/services#dx-support">DX・AI活用支援</Link>
            </li>
          </ul>
        </Reveal>
      </div>

      <div className="container footer__bottom">
        <small>&copy; {new Date().getFullYear()} {company.name} All Rights Reserved.</small>
        <ul className="footer__legal">
          <li>
            <a href="#top">個人情報保護方針</a>
          </li>
          <li>
            <a href="#top">サイトポリシー</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
