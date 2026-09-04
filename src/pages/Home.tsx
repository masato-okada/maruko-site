import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { lazy, Suspense, useRef } from 'react';
import PlantLines from '../components/PlantLines';
import Reveal, { SplitText, stagger, fadeUp } from '../components/Reveal';
import { features, services, software, news, company } from '../data/content';
import './Home.css';

const easeOut = [0.22, 1, 0.36, 1] as const;

// Three.js is the heaviest dependency; load it after the first paint.
const ParticleBrain = lazy(() => import('../three/ParticleBrain'));

const Arrow = () => (
  <svg className="btn__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

const featureIcons = [
  <path key="a" d="M4 19h16M6 15V9m4 6V5m4 10v-4m4 4V7" />,
  <path key="b" d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4zM9 12l2 2 4-4" />,
  <path key="c" d="M4 12a8 8 0 0 1 8-8m8 8a8 8 0 0 1-8 8M12 4l3 3M12 20l-3-3M4 12l3-3M20 12l-3 3" />,
  <path key="d" d="M12 2v4m0 12v4M2 12h4m12 0h4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />,
];

const marqueeItems = [
  'Design Management',
  'Design Consulting',
  'DX & AI Support',
  '3D CAD Engineering',
  'Vendor Coordination',
  'Document Review',
  'Plant Engineering',
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <>
      {/* ------------------------------------------------ HERO */}
      <section className="hero" ref={heroRef}>
        <motion.div className="hero__bg" style={{ y: bgY }}>
          <img src="/img/hero-plant.jpg" alt="" />
        </motion.div>
        <div className="hero__veil" />
        <div className="grid-bg hero__grid" />
        <PlantLines className="hero__lines" />

        <div className="container hero__inner">
          <motion.div className="hero__copy" style={{ y: textY, opacity: fade }}>
            <motion.p
              className="hero__eyebrow"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.4 }}
            >
              <span className="hero__pulse" />
              <span className="en">Plant Design Management × AI</span>
            </motion.p>
            <h1 className="hero__title">
              <SplitText text="プラント設計" delay={0.55} />
              <br />
              <SplitText text="マネジメントの" delay={0.8} />
              <br />
              <span className="hero__title-accent">
                <SplitText text="パートナー" delay={1.05} />
              </span>
            </h1>
            <motion.p
              className="hero__sub en"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
            >
              Design Management &amp; Consulting
            </motion.p>
            <motion.p
              className="hero__lead"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 1.6 }}
            >
              プラント建設プロジェクトにおける設計の要所を押さえ、
              <br className="pc" />
              品質・安全・コスト・スケジュールのバランスをとりながら前進させます。
              <br className="pc" />
              3D CADとAIを活かした次世代の設計プロセスをご提案します。
            </motion.p>
            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 1.8 }}
            >
              <Link to="/services" className="btn btn--primary">
                サービスを見る
                <Arrow />
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                お問い合わせ
                <Arrow />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: easeOut, delay: 0.3 }}
          >
            <div className="hero__glow" />
            <Suspense fallback={null}>
              <ParticleBrain className="hero__canvas" />
            </Suspense>
            <span className="hero__corner hero__corner--tl" />
            <span className="hero__corner hero__corner--tr" />
            <span className="hero__corner hero__corner--bl" />
            <span className="hero__corner hero__corner--br" />
            <motion.ul
              className="hero__hud en"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
            >
              <li>
                <span>Neural Morphology</span>
                <b>Sphere → Cortex</b>
              </li>
              <li>
                <span>Particles</span>
                <b>6,500</b>
              </li>
              <li>
                <span>Status</span>
                <b className="hero__hud-live">Learning</b>
              </li>
            </motion.ul>
          </motion.div>
        </div>

        <motion.div
          className="hero__scroll en"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1 }}
          style={{ opacity: fade }}
        >
          <span>Scroll</span>
          <i />
        </motion.div>
      </section>

      {/* ------------------------------------------------ MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="en">
              {item}
              <i />
            </span>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------ ABOUT */}
      <section className="section about">
        <div className="grid-bg" />
        <div className="container about__inner">
          <div className="about__text">
            <Reveal>
              <p className="eyebrow">About us</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">
                プラント設計に特化した
                <br />
                マネジメント・コンサルティング
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="about__lead">
                {company.name}は、プラント建設業界における設計マネジメント・設計コンサルティング業務を主軸とする会社です。
                基本計画から詳細設計、ベンダー調整や図書レビューまで、設計プロセス全体を俯瞰したマネジメントでプロジェクトを支援します。
              </p>
              <p className="about__lead">
                お客様のプロジェクト成功を第一に考え、品質・安全・コスト・スケジュールの最適なバランスを実現することを目指しています。
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link to="/company" className="link-more">
                会社案内を見る
                <Arrow />
              </Link>
            </Reveal>
          </div>

          <motion.ul
            className="about__features"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          >
            {features.map((f, i) => (
              <motion.li key={f.title} className="card about__feature" variants={fadeUp}>
                <span className="about__feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {featureIcons[i]}
                  </svg>
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="about__feature-index en">0{i + 1}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ------------------------------------------------ SERVICES */}
      <section className="section section--surface services-home">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <p className="eyebrow">Services</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">設計プロセス全体を、一貫して支援</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="section-lead">
                基本計画から詳細設計、ベンダー調整まで。プロジェクトの各フェーズに最適な形で伴走し、お客様のプロジェクト成功を支援します。
              </p>
            </Reveal>
          </div>

          <motion.div
            className="services-home__grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          >
            {services.map((s) => (
              <motion.article key={s.id} className="card service-card" variants={fadeUp}>
                <div className="service-card__head">
                  <span className="service-card__index en">{s.index}</span>
                  <span className="service-card__en en">{s.en}</span>
                </div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.summary}</p>
                <ul className="service-card__list">
                  {s.items.map((it) => (
                    <li key={it.title}>{it.title}</li>
                  ))}
                </ul>
                <Link to={`/services#${s.id}`} className="link-more">
                  詳細を見る
                  <Arrow />
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------ DX / AI */}
      <section className="section section--dark dx">
        <div className="grid-bg" />
        <div className="dx__glow" />
        <div className="container dx__inner">
          <div className="dx__copy">
            <Reveal>
              <p className="eyebrow">DX × AI</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">
                設計の知見をデータへ。
                <br />
                AIで、プラントエンジニアリングを加速する。
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="section-lead">
                3D CADモデル・設計図書・ベンダー情報をデジタルにつなぎ、レビューや整合性チェックにAIを活用。
                人の判断を要する領域に専門家が集中できる、次世代の設計ワークフローを構築します。
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link to="/services#dx-support" className="btn btn--ghost">
                DX・AI活用支援について
                <Arrow />
              </Link>
            </Reveal>
          </div>

          <motion.ol
            className="dx__flow"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          >
            {[
              { en: 'Digitize', title: '設計情報のデジタル化', text: '図書・3Dモデル・調達データを構造化し、一元管理。' },
              { en: 'Connect', title: 'データ連携・自動化', text: 'システム間をつなぎ、繰り返し作業を自動化。' },
              { en: 'Analyze', title: 'AIレビュー・整合性検証', text: 'AIが干渉・不整合・リスクの兆候を抽出。' },
              { en: 'Decide', title: '専門家による意思決定', text: '人が本質的な判断に集中し、品質とスピードを両立。' },
            ].map((step, i) => (
              <motion.li key={step.en} className="dx__step" variants={fadeUp}>
                <span className="dx__step-node">
                  <i />
                </span>
                <div className="dx__step-body">
                  <span className="dx__step-en en">
                    0{i + 1} — {step.en}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
        <PlantLines className="dx__lines" />
      </section>

      {/* ------------------------------------------------ SOFTWARE */}
      <section className="section software">
        <div className="container">
          <div className="section-head section-head--center">
            <Reveal>
              <p className="eyebrow">3D CAD Platforms</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">取り扱いソフトウェア</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="section-lead">
                プラント設備設計において、様々な3D CADソフトウェアを取り扱います。お客様の環境に合わせた最適なツールを活用します。
              </p>
            </Reveal>
          </div>
          <motion.div
            className="software__grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          >
            {software.map((g) => (
              <motion.div key={g.group} className="card software__card" variants={fadeUp}>
                <h3>{g.group}</h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------ NEWS */}
      <section className="section section--tight section--surface news-home">
        <div className="container news-home__inner">
          <div className="news-home__head">
            <Reveal>
              <p className="eyebrow">News</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">お知らせ</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <Link to="/news" className="link-more">
                一覧を見る
                <Arrow />
              </Link>
            </Reveal>
          </div>
          <motion.ul
            className="news-list"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          >
            {news.slice(0, 3).map((n) => (
              <motion.li key={n.date + n.title} variants={fadeUp}>
                <Link to="/news" className="news-list__row">
                  <time className="en">{n.date}</time>
                  <span className="chip">{n.category}</span>
                  <span className="news-list__title">{n.title}</span>
                  {n.isNew && <span className="news-list__new en">New</span>}
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ------------------------------------------------ CTA */}
      <section className="cta">
        <div className="grid-bg" />
        <div className="container cta__inner">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h2 className="section-title">
              プロジェクトのご相談は、
              <br className="sp" />
              お気軽にどうぞ。
            </h2>
            <p className="cta__lead">設計マネジメント・コンサルティング・DX支援に関するご相談を受け付けています。</p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/contact" className="btn btn--primary cta__btn">
              お問い合わせフォーム
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
