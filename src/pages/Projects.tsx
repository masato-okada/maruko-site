import PageTitle from '../components/PageTitle';
import Photo from '../components/Photo';
import Reveal from '../components/Reveal';
import Closing from '../components/Closing';
import { projects } from '../data/content';
import './Pages.css';

export default function Projects() {
  return (
    <>
      <PageTitle
        title={
          <>
            担った設計の、
            <br />
            記録。
          </>
        }
        lead="新設も改修も、水処理も化学も。設計マネジメントと設計コンサルティングを担ったプロジェクトを載せています。守秘のため名称は伏せています。"
        photo="aerialNight"
      />

      <section className="section section--surface">
        <div className="wrap">
          <div className="head">
            <h2 className="display">プロジェクト</h2>
            <p>それぞれの案件で何を担い、何が変わったかを短く記しています。</p>
          </div>
          <Reveal as="div" className="projects">
            {projects.map((p) => (
              <article key={p.title} className="project">
                <Photo name={p.photo} sizes="(max-width: 767px) 100vw, 33vw" ratio="4 / 3" />
                <p className="small muted">{p.year}年</p>
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
                <ul className="project__tags small">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <Closing />
    </>
  );
}
