import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import Reveal, { stagger, fadeUp } from '../components/Reveal';
import { services } from '../data/content';
import './Pages.css';

export default function Services() {
  return (
    <>
      <PageHero
        title="サービス"
        en="Services"
        lead="基本計画から詳細設計、ベンダー調整まで。プラント建設プロジェクトにおける設計プロセス全体をサポートします。"
      />

      <nav className="service-jump" aria-label="サービス内リンク">
        <div className="container service-jump__inner">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              <span className="en">{s.index}</span>
              {s.title}
            </a>
          ))}
        </div>
      </nav>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`section service-detail ${i % 2 === 1 ? 'section--surface' : ''}`}>
          <div className="grid-bg" />
          <div className="container service-detail__inner">
            <div className="service-detail__head">
              <Reveal>
                <span className="service-detail__index en">{s.index}</span>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="eyebrow">{s.en}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="section-title">{s.title}</h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="section-lead">{s.summary}</p>
              </Reveal>
            </div>
            <motion.div
              className="service-detail__grid"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            >
              {s.items.map((it, j) => (
                <motion.article key={it.title} className="card service-detail__item" variants={fadeUp}>
                  <span className="service-detail__item-index en">
                    {s.index}-{j + 1}
                  </span>
                  <h3>{it.title}</h3>
                  <p>{it.description}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
}
