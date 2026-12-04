import { Link } from 'react-router-dom';
import { company, nav, photos } from '../data/content';
import './Closing.css';

type Props = { compact?: boolean };

/** The last screen: the ask, the facts, the menu, one credits line. */
export default function Closing({ compact }: Props) {
  const credits = Object.values(photos);
  const seen = new Set<string>();
  const byLine = credits
    .filter((p) => (seen.has(p.by) ? false : (seen.add(p.by), true)))
    .map((p) => `${p.by}（${p.licence}）`)
    .join('、');

  return (
    <footer className={`closing on-dark ${compact ? 'closing--compact' : ''}`}>
      <div className="wrap closing__wrap">
        {!compact && (
        <div className="closing__ask">
          <h2 className="display">
            設計の相談は、
            <br />
            図面がまとまる前からどうぞ。
          </h2>
          <p className="lead">
            基本計画の段階でも、設計が走り出してからでも、まず現状を伺います。
            メールで概要をお送りください。二営業日以内にお返事します。
          </p>
          <div className="closing__actions">
            <Link to="/contact" className="btn btn--primary">
              相談を送る
            </Link>
            <a href={`mailto:${company.mail}`} className="link">
              {company.mail}
            </a>
          </div>
        </div>
        )}

        <div className="closing__grid">
          <div>
            <p className="closing__label">会社</p>
            <p>{company.name}</p>
            <p>{company.address}</p>
            <p>{company.hours}</p>
          </div>
          <div>
            <p className="closing__label">メニュー</p>
            <ul>
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="link">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="closing__label">サービス</p>
            <ul>
              <li>
                <Link to="/services#design-management" className="link">
                  設計マネジメント
                </Link>
              </li>
              <li>
                <Link to="/services#design-consulting" className="link">
                  設計コンサルティング
                </Link>
              </li>
              <li>
                <Link to="/services#dx-ai" className="link">
                  DX・AI活用支援
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="closing__foot small">
          <p>© {new Date().getFullYear()} {company.name}</p>
          <p className="closing__credits">写真: Wikimedia Commons より {byLine}</p>
        </div>
      </div>
    </footer>
  );
}
