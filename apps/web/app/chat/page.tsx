'use client';

import Link from 'next/link';
import { useI18n } from '../../lib/i18n';
import { CONVERSATIONS } from '../../lib/mock';
import { IconArrowRight, IconLink } from '../../components/Icons';

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function ChatList() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Чати' : 'Chats'}</h1>
            <p>
              {isUk
                ? 'Діалоги з активними партнерами для узгодження тренувань і графіка.'
                : 'Direct conversations with active partners to coordinate workouts and schedules.'}
            </p>
          </div>
          <Link href="/pairs" className="btn btn--secondary">
            <IconLink size={16} />
            {isUk ? 'Усі пари' : 'All pairs'}
          </Link>
        </div>

        <div className="app-list">
          {CONVERSATIONS.map((c) => {
            const name = isUk ? c.partnerName : c.partnerNameEn;
            const preview = isUk ? c.preview : c.previewEn;
            return (
              <Link key={c.id} href={`/chat/${c.id}`} className="app-list-item app-list-item--link">
                <div className="app-list-item--row">
                  <span className="app-monogram" aria-hidden="true">
                    {initialsOf(name)}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="app-partner__name">{name}</div>
                    <div className="app-partner__sub">{preview}</div>
                  </div>
                  <span className="t-small muted app-meta-label">
                    {isUk ? 'Відкрити' : 'Open'}
                    <IconArrowRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
