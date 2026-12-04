import PageTitle from '../components/PageTitle';
import Photo from '../components/Photo';
import Reveal from '../components/Reveal';
import Closing from '../components/Closing';
import { services } from '../data/content';
import './Pages.css';

export default function Services() {
  return (
    <>
      <PageTitle
        title={
          <>
            設計プロセス全体を、
            <br />
            一つの窓口で。
          </>
        }
        lead="基本計画から詳細設計、ベンダー調整まで。設計の管理、設計の改善、設計環境のデジタル化を、プロジェクトの段階に合わせて提供します。"
        photo="piping"
        facts={[
          ['設計マネジメント', '進捗・品質・リスク・調整'],
          ['設計コンサルティング', 'プロセス・品質・コスト'],
          ['DX・AI活用支援', 'データ連携・AI・3D CAD'],
          ['対象', '新設・改修・各種プラント'],
        ]}
      />

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`section service-page ${i % 2 === 0 ? 'section--surface' : ''}`}>
          <div className="wrap">
            <div className="head">
              <h2 className="display">{s.title}</h2>
              <p>{s.summary}</p>
            </div>
            <div className="service-page__grid">
              <Reveal className="service-page__photo">
                <Photo name={s.photo} sizes="(max-width: 1023px) 100vw, 40vw" ratio="4 / 5" />
              </Reveal>
              <Reveal as="dl" className="rows service-page__items" beat={2}>
                {s.items.map((it) => (
                  <div key={it.title}>
                    <dt>{it.title}</dt>
                    <dd className="muted">{it.text}</dd>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <Closing />
    </>
  );
}
