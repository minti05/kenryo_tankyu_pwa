import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { useAuth } from '../features/auth/context';
import { CONTACT_EMAIL } from '../lib/links';
import styles from './SupportPage.module.css';
import './DeveloperPage.css';

const creators = [
  {
    name: '後藤碧生',
    role: '代表',
    photo: '/media/developer-aoi-goto.jpg',
    photoWidth: 768,
    photoHeight: 512,
    portraitClass: '',
    instagram: 'https://www.instagram.com/aosta__516/',
    email: CONTACT_EMAIL,
    messages: [
      '先輩たちが積み上げてきた探究を皆さんの資産に。そしてそれを使って更に深い探究へとつなげてほしい。そんな想いでこのアプリをつくっています。',
      'アプリ開発に興味がある人、一緒に作ってみたい人も、気軽に連絡してください。経験がなくても、興味があるだけでも大歓迎です！',
    ],
  },
  {
    name: '田口壱星',
    role: '副代表',
    photo: '/media/developer-issei-taguchi-crab.jpg',
    photoWidth: 734,
    photoHeight: 734,
    portraitClass: ' creator-portrait-taguchi',
    instagram: 'https://www.instagram.com/tagu_chi4510471',
    email: 'taguchi4510471@gmail.com',
    messages: [
      '在学中に、過去作品を見つけられなくて苦労したのでアプリを作り出そうと提案して今に至ります。主に言い出しっぺでしかないですが。',
      '北大で工学（特に機械工学）を専攻しているのでせめてでも探究のお役に立てることが合ったら協力させてください。暇な人も連絡待っています',
    ],
  },
];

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
  async function copyEmail(email: string) {
    if (messageTimer.current) clearTimeout(messageTimer.current);
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      // Opening the mail app still works when clipboard access is unavailable.
    }
    setCopyMessage(copied ? 'メールアドレスをコピーしました' : `コピーできませんでした：${email}`);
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
      {creators.map((creator) => (
        <section
          className="developer-card"
          key={creator.email}
          aria-label={`${creator.name}の紹介`}
        >
          <div className="creator-profile">
            <div className={`creator-portrait${creator.portraitClass}`}>
              <img
                src={creator.photo}
                alt={`${creator.name}の顔写真`}
                width={creator.photoWidth}
                height={creator.photoHeight}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <p className="creator-role">探究アーカイブ制作委員会 {creator.role}</p>
              <h2 className="creator-name">{creator.name}</h2>
              <p className="creator-year">2020年度入学・探究科3期生</p>
            </div>
          </div>
          {creator.messages.map((message) => (
            <p className="creator-message" key={message}>
              {message}
            </p>
          ))}
          <div className="creator-contacts">
            <a href={creator.instagram} target="_blank" rel="noopener noreferrer">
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
            <a href={`mailto:${creator.email}`} onClick={() => void copyEmail(creator.email)}>
              <Mail size={20} aria-hidden="true" />
              <span>メールで連絡</span>
            </a>
          </div>
        </section>
      ))}
      <div role="status" aria-live="polite" aria-atomic="true">
        {copyMessage && <div className="creator-snackbar">{copyMessage}</div>}
      </div>
    </div>
  );
}
