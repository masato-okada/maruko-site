import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import Reveal, { stagger, fadeUp } from '../components/Reveal';
import { company, history } from '../data/content';
import './Pages.css';

export default function Company() {
  const rows = [
    ['会社名', company.name],
    ['所在地', company.address],
    ['設立', company.founded],
    ['事業内容', company.business],
    ['代表者', company.representative],
  ];

  return (
    <>
      <PageHero title="会社案内" en="Company" lead="プラント設計の現場を知る専門家として、プロジェクトの成功に伴走します。" />

      <section className="section philosophy">
        <div className="grid-bg" />
        <div className="container philosophy__inner">
          <Reveal>
            <p className="eyebrow">Philosophy</p>
            <h2 className="section-title">
              設計の要所を押さえ、
              <br />
              プロジェクトを前へ。
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="philosophy__text">
              {company.name}は、プラント建設業界における設計マネジメント・設計コンサルティング業務を主軸とし、
              お客様のプロジェクト成功を第一に考え、品質・安全・コスト・スケジュールの最適なバランスを実現することを目指しています。
            </p>
            <p className="philosophy__text">
              3D CADやデータ連携、AIといった最新技術を設計プロセスに取り込み、人の専門性が最も活きる形へ業務を再設計していきます。
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <p className="eyebrow">Overview</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">会社概要</h2>
            </Reveal>
          </div>
          <motion.dl className="overview" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {rows.map(([k, v]) => (
              <motion.div key={k} className="overview__row" variants={fadeUp}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <p className="eyebrow">History</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">沿革</h2>
            </Reveal>
          </div>
          <motion.ol className="timeline" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {history.map((h) => (
              <motion.li key={h.date} className="timeline__item" variants={fadeUp}>
                <span className="timeline__node" />
                <time className="timeline__date en">{h.date}</time>
                <p className="timeline__text">{h.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>
    </>
  );
}
