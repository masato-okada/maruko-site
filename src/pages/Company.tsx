import PageTitle from '../components/PageTitle';
import Reveal from '../components/Reveal';
import WordHighlight from '../components/WordHighlight';
import Closing from '../components/Closing';
import { company, history } from '../data/content';
import './Pages.css';

export default function Company() {
  return (
    <>
      <PageTitle
        title={
          <>
            設計の現場を知る、
            <br />
            小さな会社です。
          </>
        }
        lead="丸幸商会は、プラント建設の設計マネジメントと設計コンサルティングを行う会社です。設計の現場に入り、判断の順序を整えます。"
        photo="towers"
        facts={[
          ['設立', company.founded],
          ['代表', company.representative],
          ['所在地', company.address],
          ['営業時間', company.hours],
        ]}
      />

      <section className="section section--surface">
        <div className="wrap statement__wrap">
          <WordHighlight text="お客様のプロジェクトが成功すること。 それが私たちの第一の目的です。 品質・安全・コスト・工程の [最適な均衡]を、設計の段階で実現します。" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="display">会社概要</h2>
            <p>会社の基本情報です。所在地は区名までを載せています。詳しい住所はお問い合わせの際にお伝えします。</p>
          </div>
          <Reveal as="dl" className="rows table">
            {[
              ['会社名', company.name],
              ['事業内容', company.business],
              ['設立', company.founded],
              ['代表者', company.representative],
              ['所在地', company.address],
              ['連絡先', company.mail],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </Reveal>
          <Reveal as="div" className="history" beat={2}>
            <h3>沿革</h3>
            <dl className="rows table">
              {history.map((h) => (
                <div key={h.date}>
                  <dt className="muted">{h.date}</dt>
                  <dd>{h.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <Closing />
    </>
  );
}
