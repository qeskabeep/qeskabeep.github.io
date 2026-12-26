import { useEffect, useState } from 'react'

type Lang = 'ru' | 'en'

const PHOTO_FILES = ['photo.jpg', 'photo.png', 'photo.webp']

const copy = {
  ru: {
    title: 'qeska — визитка',
    name: 'qeska',
    role: 'вайб-кодер',
    tagline: 'ковыряю всё, до чего дотянутся руки, чтобы сделать лучше',
    likesTitle: 'заходит',
    likes: ['вайбкодить', 'песни onda andar', 'игра KinitoPET'],
    dislikesTitle: 'не заходит',
    dislikes: ['67', 'Сердцеед', 'Пантера', 'и всё такое'],
    linksTitle: 'найти меня',
    githubNote: 'код и проекты',
    telegramNote: 'написать мне',
    photoAlt: 'аниме-девушка с синими волосами',
    photoSoon: 'тут будет фото',
    footer: '© 2026 qeska',
    made: 'сделано на вайб-кодинге',
    ticker: ['qeska', 'вайб-кодер', 'вайбкодить', 'игра KinitoPET', 'песни onda andar'],
    langLabel: 'язык',
  },
  en: {
    title: 'qeska — card',
    name: 'qeska',
    role: 'vibe coder',
    tagline: 'I tinker with everything I can get my hands on to make it better',
    likesTitle: 'likes',
    likes: ['vibe coding', 'songs by onda andar', 'the game KinitoPET'],
    dislikesTitle: 'dislikes',
    dislikes: ['67', 'Serdtseed', 'Pantera', 'and the like'],
    linksTitle: 'find me',
    githubNote: 'code and projects',
    telegramNote: 'send me a message',
    photoAlt: 'anime girl with blue hair',
    photoSoon: 'photo coming soon',
    footer: '© 2026 qeska',
    made: 'made on vibe coding',
    ticker: ['qeska', 'vibe coder', 'vibe coding', 'the game KinitoPET', 'songs by onda andar'],
    langLabel: 'language',
  },
} as const

function Photo({ alt, placeholder }: { alt: string; placeholder: string }) {
  const [index, setIndex] = useState(0)
  const sources = PHOTO_FILES.map((file) => `${import.meta.env.BASE_URL}${file}`)

  if (index >= sources.length) {
    return <div className="photo photo-empty">{placeholder}</div>
  }

  return (
    <div className="photo">
      <img
        key={sources[index]}
        src={sources[index]}
        alt={alt}
        width={400}
        height={400}
        onError={() => setIndex((value) => value + 1)}
      />
    </div>
  )
}

export function App() {
  const [lang, setLang] = useState<Lang>(() =>
    typeof localStorage !== 'undefined' && localStorage.getItem('lang') === 'en' ? 'en' : 'ru',
  )
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.title
    localStorage.setItem('lang', lang)
  }, [lang, t.title])

  return (
    <div className="page">
      <header className="top">
        <div className="lang" role="group" aria-label={t.langLabel}>
          <button type="button" aria-pressed={lang === 'ru'} onClick={() => setLang('ru')}>
            ру
          </button>
          <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
            en
          </button>
        </div>
      </header>

      <main>
        <section className="hero" aria-label={t.name}>
          <h1 className="name">
            <span>{t.name}</span>
          </h1>
          <div className="role-row">
            <p className="role">{t.role}</p>
            <p className="tagline">{t.tagline}</p>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((group) => (
              <div className="ticker-group" key={group}>
                {t.ticker.map((item) => (
                  <span className="ticker-item" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="panel" aria-label={t.name}>
          <div className="panel-grid">
            <Photo alt={t.photoAlt} placeholder={t.photoSoon} />

            <div className="tastes">
              <div className="taste">
                <h2>{t.likesTitle}</h2>
                <ul className="likes">
                  {t.likes.map((item, index) => (
                    <li key={item} className={index === 0 ? 'like-main' : 'like-more'}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="taste">
                <h2>{t.dislikesTitle}</h2>
                <ul className="dislikes">
                  {t.dislikes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <nav className="links" aria-label={t.linksTitle}>
            <a className="link" href="https://github.com/qeskabeep" target="_blank" rel="noreferrer">
              <span className="link-text">
                <span className="link-nick">qeskabeep</span>
                <span className="link-label">GitHub · {t.githubNote}</span>
              </span>
            </a>
            <a className="link" href="https://t.me/qeska" target="_blank" rel="noreferrer">
              <span className="link-text">
                <span className="link-nick">qeska</span>
                <span className="link-label">Telegram · {t.telegramNote}</span>
              </span>
            </a>
          </nav>
        </section>
      </main>

      <footer className="foot">
        <span>{t.footer}</span>
        <span>{t.made}</span>
      </footer>
    </div>
  )
}
