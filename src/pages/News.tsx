import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import { stagger, fadeUp } from '../components/Reveal';
import { news } from '../data/content';
import './Pages.css';

export default function News() {
  return (
    <>
      <PageHero title="お知らせ" en="News" lead="丸幸商会からの最新情報をお届けします。" />

      <section className="section">
        <div className="container news-page">
          <motion.ul className="news-list" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {news.map((n) => (
              <motion.li key={n.date + n.title} variants={fadeUp}>
                <a href="#top" className="news-list__row" onClick={(e) => e.preventDefault()}>
                  <time className="en">{n.date}</time>
                  <span className="chip">{n.category}</span>
                  <span className="news-list__title">{n.title}</span>
                  {n.isNew && <span className="news-list__new en">New</span>}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </>
  );
}
