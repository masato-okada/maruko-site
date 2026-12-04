import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import Reveal from '../components/Reveal';
import WordHighlight from '../components/WordHighlight';
import ContourField from '../components/ContourField';
import Closing from '../components/Closing';
import { company, services, steps, software, news } from '../data/content';
import './Home.css';

export default function Home() {
  return (
    <>
      {/* Screen 1: the photograph, the words on its dark side, four facts at the foot. */}
      <section className="section hero">
        <div className="hero__photo">
          <Photo name="heroNight" sizes="100vw" eager position="62% 50%" />
        </div>
        <div className="wrap hero__wrap">
          <div className="hero__text">
            <h1 className="display enter">
              プラント設計を、
              <br />
              設計の側から動かす。
            </h1>
            <p className="lead enter" data-order="2">
              {company.name}は、プラント建設の設計マネジメントと設計コンサルティングを行う会社です。
              基本計画から詳細設計、ベンダー調整、図書レビューまで、設計プロセス全体を引き受けます。
            </p>
            <div className="hero__actions enter" data-order="3">
              <Link to="/services" className="btn btn--primary">
                サービスを見る
              </Link>
              <Link to="/contact" className="btn btn--on-photo">
                相談する
              </Link>
            </div>
          </div>
          <dl className="facts hero__facts enter" data-order="3">
            <div>
              <dt>事業</dt>
              <dd>設計マネジメント</dd>
            </div>
            <div>
              <dt>専門</dt>
              <dd>プラント・設備設計</dd>
            </div>
            <div>
              <dt>環境</dt>
              <dd>3D CAD・データ連携・AI</dd>
            </div>
            <div>
              <dt>所在地</dt>
              <dd>{company.address}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Screen 2: the statement, read word by word as it crosses the screen. */}
      <section className="section statement">
        <div className="wrap statement__wrap">
          <WordHighlight text="設計は、図面を描く前に ほぼ決まっています。 誰が、いつ、何を決め、 どこで整合を確かめるか。 私たちはその[要所]を押さえ、 品質・安全・コスト・工程の均衡をとって、 プロジェクトを前に進めます。" />
          <p className="statement__foot muted">
            {company.name}の仕事は、設計の現場に入り、判断の順序を整えることです。
          </p>
        </div>
      </section>

      {/* Screen 3: three services, each with its photograph. */}
      <section className="section section--surface services">
        <div className="wrap">
          <div className="head">
            <h2 className="display">三つのサービス</h2>
            <p>設計の管理、設計の改善、設計環境のデジタル化。プロジェクトの段階に合わせて、必要なものから始められます。</p>
          </div>
          <Reveal as="div" className="services__grid">
            {services.map((s) => (
              <Link key={s.id} to={`/services#${s.id}`} className="service">
                <Photo name={s.photo} sizes="(max-width: 767px) 100vw, 33vw" ratio="4 / 3" />
                <h3>{s.title}</h3>
                <p className="muted">{s.summary}</p>
                <ul className="service__list small">
                  {s.items.slice(0, 3).map((it) => (
                    <li key={it.title}>{it.title}</li>
                  ))}
                </ul>
                <span className="link">詳しく読む</span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Screen 4: how a project runs, beside a photograph of the work. */}
      <section className="section how">
        <div className="wrap how__wrap">
          <div className="head">
            <h2 className="display">進め方</h2>
            <p>どのプロジェクトでも、この四つの順で進みます。途中からの参加では、現状を読むところから始めます。</p>
          </div>
          <div className="how__grid">
            <Reveal className="how__photo">
              <Photo name="maintenance" sizes="(max-width: 1023px) 100vw, 40vw" ratio="4 / 5" />
            </Reveal>
            <Reveal as="dl" className="how__steps rows" beat={2}>
              {steps.map((s, i) => (
                <div key={s.title} className="how__step">
                  <dt>
                    <span className="how__num">{i + 1}</span>
                    {s.title}
                  </dt>
                  <dd className="muted">{s.text}</dd>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Screen 5 (dark): DX and AI, the one effect in its frame, the CAD platforms. */}
      <section className="section section--dark dx">
        <div className="wrap">
          <div className="head">
            <h2 className="display">設計のデータを、仕事に使う。</h2>
            <p>3D CADモデル、設計図書、ベンダー情報をつなぎ、照合と不整合の抽出にAIを使います。人は判断に集中します。</p>
          </div>
          <div className="dx__grid">
            <Reveal className="dx__frame" data-visual>
              <ContourField className="dx__canvas" />
              <div className="dx__frame-notes small">
                <span>配管・機器・図書の整合</span>
                <span>差分の自動抽出</span>
              </div>
            </Reveal>
            <Reveal className="dx__text" beat={2}>
              <ul className="rows dx__list">
                <li>
                  <h3>業務プロセスのデジタル化</h3>
                  <p className="muted">紙と手作業の工程を置き換え、進捗と判断の経緯を追えるようにします。</p>
                </li>
                <li>
                  <h3>データ連携と自動化</h3>
                  <p className="muted">システム間のデータをつなぎ、繰り返しの作業を自動化します。</p>
                </li>
                <li>
                  <h3>AIによる図書確認の支援</h3>
                  <p className="muted">図書の照合や不整合の抽出にAIを使い、見落としを減らします。</p>
                </li>
              </ul>
              <div className="dx__software">
                {software.map((g) => (
                  <div key={g.group}>
                    <p className="small">{g.group}</p>
                    <p>{g.items.join(' / ')}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Screen 6: the work in the field, and the news. */}
      <section className="section field">
        <div className="wrap field__wrap">
          <div className="field__grid">
            <Reveal className="field__photo">
              <Photo name="aerialNight" sizes="(max-width: 1023px) 100vw, 58vw" ratio="3 / 2" />
            </Reveal>
            <div className="field__side">
              <Reveal beat={2}>
                <h2 className="display">現場で、設計の側に立つ。</h2>
                <p className="muted field__text">
                  新設も改修も、水処理も化学も。設計の管理と改善を担った仕事を、実績のページに載せています。
                </p>
                <Link to="/projects" className="link">
                  実績を見る
                </Link>
              </Reveal>
              <Reveal as="div" className="field__news" beat={2}>
                <ul className="rows">
                  {news.slice(0, 3).map((n) => (
                    <li key={n.date}>
                      <Link to="/news" className="news-row">
                        <time className="small muted">{n.date}</time>
                        <span>{n.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Screen 7: the closing. */}
      <Closing />
    </>
  );
}
