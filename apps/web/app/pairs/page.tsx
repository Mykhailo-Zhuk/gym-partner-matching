import Link from 'next/link';
import { CONVERSATIONS, MY_PAIRS } from '@/lib/mock';

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function Pairs() {
  const chatIdFor = (partnerId: string) =>
    CONVERSATIONS.find((c) => c.partnerId === partnerId)?.id;

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Мої пари</h1>
            <p>Активні напарники, найближчі спільні тренування та швидкий перехід у чат.</p>
          </div>
          <Link href="/matches" className="btn btn--secondary">
            Знайти ще партнера
          </Link>
        </div>

        <div className="app-list">
          {MY_PAIRS.map((m) => {
            const chatId = chatIdFor(m.partnerId);
            return (
              <article key={m.id} className="app-list-item">
                <div className="app-list-item--row">
                  <span className="app-monogram app-monogram--accent" aria-hidden="true">
                    {initialsOf(m.partnerName)}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="app-partner__name">{m.partnerName}</div>
                    <div className="app-partner__sub">{m.lastMessage}</div>
                  </div>
                  <span className="app-tag app-tag--accent">
                    {m.scheduledAt ?? 'Розклад не вказано'}
                  </span>
                </div>

                <div className="btn-row">
                  {chatId ? (
                    <Link href={`/chat/${chatId}`} className="btn btn--primary">
                      Відкрити чат
                    </Link>
                  ) : null}
                  <Link href="/schedule" className="btn btn--secondary">
                    Розклад
                  </Link>
                  <Link href="/dashboard" className="btn btn--secondary">
                    Дашборд
                  </Link>
                  <Link href="/rating" className="btn btn--secondary">
                    Оцінити
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
