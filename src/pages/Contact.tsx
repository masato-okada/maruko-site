import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { company } from '../data/content';
import './Pages.css';

type Field = { id: string; label: string; type?: 'text' | 'email' | 'textarea'; required?: boolean; placeholder?: string };

const fields: Field[] = [
  { id: 'name', label: 'お名前', required: true, placeholder: '山田 太郎' },
  { id: 'email', label: 'メールアドレス', type: 'email', required: true, placeholder: 'you@example.co.jp' },
  { id: 'company', label: '会社名', placeholder: '株式会社〇〇' },
  { id: 'subject', label: '件名', required: true, placeholder: '設計マネジメントのご相談' },
  { id: 'message', label: 'お問い合わせ内容', type: 'textarea', required: true, placeholder: 'ご相談内容をご記入ください' },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Static site: hand off to the mail client with the form contents pre-filled.
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`【お問い合わせ】${data.get('subject') ?? ''}`);
    const body = encodeURIComponent(
      `お名前: ${data.get('name')}\nメール: ${data.get('email')}\n会社名: ${data.get('company')}\n\n${data.get('message')}`,
    );
    window.location.href = `mailto:${company.mail}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <PageHero title="お問い合わせ" en="Contact" lead="お問い合わせ・ご相談は、以下のフォームまたはメールアドレスよりお気軽にご連絡ください。" />

      <section className="section">
        <div className="grid-bg" />
        <div className="container contact">
          <Reveal className="contact__info">
            <p className="eyebrow">Contact info</p>
            <h2 className="section-title">連絡先情報</h2>
            <dl className="contact__details">
              <div>
                <dt className="en">Mail</dt>
                <dd>
                  <a href={`mailto:${company.mail}`}>{company.mail}</a>
                </dd>
              </div>
              <div>
                <dt className="en">Tel</dt>
                <dd>{company.tel}</dd>
              </div>
              <div>
                <dt className="en">Address</dt>
                <dd>{company.address}</dd>
              </div>
              <div>
                <dt className="en">Hours</dt>
                <dd>{company.hours}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="contact__form-wrap" delay={0.15}>
            <form className="form" onSubmit={onSubmit} noValidate={false}>
              {fields.map((f) => (
                <div key={f.id} className={`form__group ${f.type === 'textarea' ? 'form__group--full' : ''}`}>
                  <label htmlFor={f.id} className="form__label">
                    {f.label}
                    {f.required ? <span className="form__req">必須</span> : <span className="form__opt">任意</span>}
                  </label>
                  {f.type === 'textarea' ? (
                    <textarea id={f.id} name={f.id} rows={7} required={f.required} placeholder={f.placeholder} className="form__control" />
                  ) : (
                    <input
                      id={f.id}
                      name={f.id}
                      type={f.type ?? 'text'}
                      required={f.required}
                      placeholder={f.placeholder}
                      className="form__control"
                    />
                  )}
                </div>
              ))}
              <div className="form__group form__group--full form__actions">
                <motion.button type="submit" className="btn btn--primary" whileTap={{ scale: 0.97 }}>
                  送信する
                  <svg className="btn__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </motion.button>
                <AnimatePresence>
                  {sent && (
                    <motion.p
                      className="form__note"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      メールソフトが起動します。送信が完了しない場合は {company.mail} まで直接ご連絡ください。
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
