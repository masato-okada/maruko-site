import type { ReactNode } from 'react';
import Photo from './Photo';
import { photos } from '../data/content';
import './PageTitle.css';

type Props = {
  title: ReactNode;
  lead: string;
  photo?: keyof typeof photos;
  facts?: [string, string][];
};

/** A sub page's first screen: the title and one sentence, a photograph on the right, facts on a hairline. */
export default function PageTitle({ title, lead, photo, facts }: Props) {
  return (
    <section className={`section title ${photo ? '' : 'title--short'}`}>
      <div className="wrap title__wrap">
        <div className="title__grid">
          <div className="title__text">
            <h1 className="display enter">{title}</h1>
            <p className="lead muted enter" data-order="2">
              {lead}
            </p>
          </div>
          {photo && (
            <div className="title__photo enter" data-order="2">
              <Photo name={photo} sizes="(max-width: 1023px) 100vw, 40vw" ratio="4 / 5" eager />
            </div>
          )}
        </div>
        {facts && (
          <dl className="facts title__facts enter" data-order="3">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
