import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import Reveal, { stagger, fadeUp } from '../components/Reveal';
import { projects } from '../data/content';
import './Pages.css';

export default function Projects() {
  return (
    <>
      <PageHero
        title="実績紹介"
        en="Projects"
        lead="これまでに様々なプラント建設プロジェクトにおいて、設計マネジメント・設計コンサルティング業務を担当してまいりました。"
      />

      <section className="section">
        <div className="grid-bg" />
        <div className="container">
          <div className="section-head">
            <Reveal>
              <p className="eyebrow">Track record</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">プロジェクト実績</h2>
            </Reveal>
          </div>

          <motion.div className="project-list" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {projects.map((p, i) => (
              <motion.article key={p.title} className="card project" variants={fadeUp}>
                <div className="project__meta">
                  <span className="project__index en">0{i + 1}</span>
                  <span className="project__category en">{p.category}</span>
                  <span className="project__year en">{p.year}</span>
                </div>
                <div className="project__body">
                  <h3 className="project__title">{p.title}</h3>
                  <p className="project__desc">{p.description}</p>
                  <ul className="project__tags">
                    {p.tags.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
