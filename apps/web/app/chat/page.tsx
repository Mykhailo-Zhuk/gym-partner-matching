import Link from 'next/link';
import { CONVERSATIONS } from '../../lib/mock';

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function ChatList() {
  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Чати</h1>
            <p>Діалоги з активними партнерами для узгодження тренувань і графіка.</p>
          </div>
          <Link href="/pairs" className="btn btn--secondary">
            Усі пари
          </Link>
        </div>

        <div className="app-list">
          {CONVERSATIONS.map((c) => (
            <Link key={c.id} href={`/chat/${c.id}`} className="app-list-item app-list-item--link">
              <div className="app-list-item--row">
                <span className="app-monogram" aria-hidden="true">
                  {initialsOf(c.partnerName)}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="app-partner__name">{c.partnerName}</div>
                  <div className="app-partner__sub">{c.preview}</div>
                </div>
                <span className="t-small muted">Відкрити →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
