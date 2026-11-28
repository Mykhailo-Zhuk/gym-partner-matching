'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import {
  REQUESTS_INBOX,
  getGoalLabel,
  getLevelLabel,
  type IncomingRequest,
} from '@/lib/mock';
import { IconCheck, IconLink, IconUsers } from '@/components/Icons';

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function Requests() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const [handled, setHandled] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);

  function respond(r: IncomingRequest, accept: boolean) {
    const first = (isUk ? r.fromName : r.fromNameEn).split(' ')[0];
    setHandled((h) => ({ ...h, [r.id]: true }));
    setToast(
      accept
        ? isUk
          ? `Запит прийнято: ${first}`
          : `Request accepted: ${first}`
        : isUk
        ? 'Запит відхилено'
        : 'Request declined',
    );
    setTimeout(() => setToast(null), 2000);
  }

  const pending = REQUESTS_INBOX.filter((r) => !handled[r.id]);

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Запити на партнера' : 'Partner requests'}</h1>
            <p>
              {isUk
                ? 'Вхідні запрошення на спільні тренування у залах Києва.'
                : 'Incoming training partner invitations in Kyiv clubs.'}
            </p>
          </div>
          <span className="app-tag mono">
            {isUk ? `${pending.length} активних` : `${pending.length} pending`}
          </span>
        </div>

        {pending.length === 0 ? (
          <div className="app-panel app-panel--white">
            <p>
              {isUk
                ? 'Усі вхідні запити розглянуто. Перейдіть до каталогу партнерів або активних пар.'
                : 'All incoming requests have been reviewed. Visit your pairs or browse partners.'}
            </p>
            <div className="btn-row">
              <Link href="/pairs" className="btn btn--primary">
                <IconLink size={16} />
                {isUk ? 'Перейти до пар' : 'Go to pairs'}
              </Link>
              <Link href="/matches" className="btn btn--secondary">
                <IconUsers size={16} />
                {isUk ? 'Каталог партнерів' : 'Partner catalog'}
              </Link>
            </div>
          </div>
        ) : (
          <div className="app-list">
            {pending.map((r) => {
              const name = isUk ? r.fromName : r.fromNameEn;
              const gym = isUk ? r.gymName : r.gymNameEn;
              const at = isUk ? r.at : r.atEn;
              return (
                <article key={r.id} className="app-list-item">
                  <div className="app-list-item--row">
                    <span className="app-monogram" aria-hidden="true">
                      {initialsOf(name)}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="app-partner__name">{name}</div>
                      <div className="app-partner__sub">
                        {getLevelLabel(r.level, locale)} · {getGoalLabel(r.goal, locale)} · {gym}
                      </div>
                    </div>
                    <span className="app-tag">{at}</span>
                  </div>

                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => respond(r, true)}
                    >
                      <IconCheck size={16} />
                      {isUk ? 'Прийняти' : 'Accept'}
                    </button>
                    <button
                      type="button"
                      className="btn btn--secondary"
                      onClick={() => respond(r, false)}
                    >
                      {isUk ? 'Відхилити' : 'Decline'}
                    </button>
                  </div>
                </article>
              );
            })}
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
