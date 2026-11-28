'use client';

import { useState } from 'react';
import Link from 'next/link';
import { REQUESTS_INBOX, GOAL_LABEL, LEVEL_LABEL, type IncomingRequest } from '@/lib/mock';

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function Requests() {
  const [handled, setHandled] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);

  function respond(r: IncomingRequest, accept: boolean) {
    setHandled((h) => ({ ...h, [r.id]: true }));
    setToast(accept ? `Запит прийнято: ${r.fromName.split(' ')[0]}` : 'Запит відхилено');
    setTimeout(() => setToast(null), 2000);
  }

  const pending = REQUESTS_INBOX.filter((r) => !handled[r.id]);

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Запити на партнера</h1>
            <p>Вхідні запрошення на спільні тренування у залах Києва.</p>
          </div>
          <span className="app-tag mono">{pending.length} активних</span>
        </div>

        {pending.length === 0 ? (
          <div className="app-panel app-panel--white">
            <p>Усі вхідні запити розглянуто. Перейдіть до каталогу партнерів або активних пар.</p>
            <div className="btn-row">
              <Link href="/pairs" className="btn btn--primary">
                Перейти до пар
              </Link>
              <Link href="/matches" className="btn btn--secondary">
                Каталог партнерів
              </Link>
            </div>
          </div>
        ) : (
          <div className="app-list">
            {pending.map((r) => (
              <article key={r.id} className="app-list-item">
                <div className="app-list-item--row">
                  <span className="app-monogram" aria-hidden="true">
                    {initialsOf(r.fromName)}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="app-partner__name">{r.fromName}</div>
                    <div className="app-partner__sub">
                      {LEVEL_LABEL[r.level]} · {GOAL_LABEL[r.goal]} · {r.gymName}
                    </div>
                  </div>
                  <span className="app-tag">{r.at}</span>
                </div>

                <div className="btn-row">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => respond(r, true)}
                  >
                    Прийняти
                  </button>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => respond(r, false)}
                  >
                    Відхилити
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {toast ? (
          <div className="app-toast" role="status">
            {toast}
          </div>
        ) : null}
      </div>
    </main>
  );
}
