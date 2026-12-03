import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { useAuth } from '../features/auth/context';
import { CONTACT_EMAIL } from '../lib/links';
import styles from './SupportPage.module.css';
import './DeveloperPage.css';

export default function DeveloperPage() {
  const { session } = useAuth();
  const [copyMessage, setCopyMessage] = useState('');
  const messageTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (messageTimer.current) clearTimeout(messageTimer.current);
    },
    [],
  );
  async function copyEmail() {
    if (messageTimer.current) clearTimeout(messageTimer.current);
    let copied = false;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      copied = true;
    } catch {
      // Opening the mail app still works when clipboard access is unavailable.
    }
    setCopyMessage(
      copied ? 'メールアドレスをコピーしました' : `コピーできませんでした：${CONTACT_EMAIL}`,
    );
    messageTimer.current = setTimeout(() => setCopyMessage(''), copied ? 2500 : 5000);
  }
  return (
    <div className={styles.page}>
      <Link className={styles.back} to={session ? '/account' : '/welcome'}>
        <ArrowLeft size={18} aria-hidden="true" />
        戻る
      </Link>
      <header>
        <h1>開発者をのぞく</h1>
      </header>
      <section className="developer-card" aria-label="開発者の紹介">
        <div className="creator-profile">
          <div className="creator-portrait">
            <img
              src="/media/developer-aoi-goto.jpg"
              alt="後藤碧生の顔写真"
              width="768"
              height="512"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <p className="creator-role">探究アーカイブ制作委員会 代表</p>
            <p className="creator-name">後藤碧生</p>
            <p className="creator-year">2020年度入学・探究科3期生</p>
          </div>
        </div>
        <p className="creator-message">
          先輩たちが積み上げてきた探究を皆さんの資産に。そしてそれを使って更に深い探究へとつなげてほしい。そんな想いでこのアプリをつくっています。
        </p>
        <p className="creator-message">
          アプリ開発に興味がある人、一緒に作ってみたい人も、気軽に連絡してください。経験がなくても、興味があるだけでも大歓迎です！
        </p>
        <div className="creator-contacts">
          <a href="https://www.instagram.com/aosta__516/" target="_blank" rel="noopener noreferrer">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>
              Instagram<span className="sr-only">（新しいタブで開きます）</span>
            </span>
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} onClick={() => void copyEmail()}>
            <Mail size={20} aria-hidden="true" />
            <span>メールで連絡</span>
          </a>
        </div>
      </section>
      <div role="status" aria-live="polite" aria-atomic="true">
        {copyMessage && <div className="creator-snackbar">{copyMessage}</div>}
      </div>
    </div>
  );
}
