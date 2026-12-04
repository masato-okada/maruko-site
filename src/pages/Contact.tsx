import { useState, type FormEvent } from 'react';
import PageTitle from '../components/PageTitle';
import Reveal from '../components/Reveal';
import Closing from '../components/Closing';
import { company } from '../data/content';
import './Pages.css';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`お問い合わせ: ${d.get('subject') ?? ''}`);
    const body = encodeURIComponent(
      `お名前: ${d.get('name')}\n会社名: ${d.get('company')}\nメール: ${d.get('email')}\n\n${d.get('message')}`,
    );
    window.location.href = `mailto:${company.mail}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <PageTitle
        title={
          <>
            まず、現状を
            <br />
            伺います。
          </>
        }
        lead="図面がまとまる前でも構いません。プロジェクトの段階と困っていることをお送りください。二営業日以内にお返事します。"
        facts={[
          ['メール', company.mail],
          ['営業時間', company.hours],
          ['所在地', company.address],
          ['返信', '二営業日以内'],
        ]}
      />

      <section className="section section--surface">
        <div className="wrap contact">
          <div className="head">
            <h2 className="display">相談を送る</h2>
            <p>送信ボタンを押すと、お使いのメールソフトに内容が入った状態で開きます。そのまま送ってください。</p>
          </div>
          <Reveal as="div">
            <form className="form" onSubmit={onSubmit}>
              <label className="form__field">
                <span>お名前</span>
                <input name="name" type="text" required autoComplete="name" />
              </label>
              <label className="form__field">
                <span>会社名</span>
                <input name="company" type="text" autoComplete="organization" />
              </label>
              <label className="form__field">
                <span>メールアドレス</span>
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label className="form__field">
                <span>件名</span>
                <input name="subject" type="text" required />
              </label>
              <label className="form__field form__field--full">
                <span>内容</span>
                <textarea name="message" rows={7} required />
              </label>
              <div className="form__actions form__field--full">
                <button type="submit" className="btn btn--primary">
                  相談を送る
                </button>
                {sent && (
                  <p className="small muted" role="status">
                    メールソフトが開きます。開かない場合は {company.mail} へ直接お送りください。
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <Closing compact />
    </>
  );
}
