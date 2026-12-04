import PageTitle from '../components/PageTitle';
import Reveal from '../components/Reveal';
import Closing from '../components/Closing';
import { news } from '../data/content';
import './Pages.css';

export default function News() {
  return (
    <>
      <PageTitle title="お知らせ" lead="丸幸商会からの連絡事項です。受注、サービスの追加、会社の変更を載せています。" />

      <section className="section section--surface">
        <div className="wrap">
          <Reveal as="div" className="rows news-list">
            {news.map((n) => (
              <div key={n.date} className="news-row">
                <time className="small muted">{n.date}</time>
                <span>{n.title}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Closing />
    </>
  );
}
