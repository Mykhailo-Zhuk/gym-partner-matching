'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { CONVERSATIONS, MY_PAIRS } from '@/lib/mock';
import {
  IconBarChart,
  IconCalendar,
  IconMessage,
  IconStar,
  IconUsers,
} from '@/components/Icons';

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function Pairs() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const chatIdFor = (partnerId: string) =>
    CONVERSATIONS.find((c) => c.partnerId === partnerId)?.id;

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Мої пари' : 'My pairs'}</h1>
            <p>
              {isUk
                ? 'Активні напарники, найближчі спільні тренування та швидкий перехід у чат.'
                : 'Active training partners, upcoming sessions, and direct chat access.'}
            </p>
          </div>
          <Link href="/matches" className="btn btn--secondary">
            <IconUsers size={16} />
            {isUk ? 'Знайти ще партнера' : 'Find more partners'}
          </Link>
        </div>

        <div className="app-list">
          {MY_PAIRS.map((m) => {
            const chatId = chatIdFor(m.partnerId);
            const name = isUk ? m.partnerName : m.partnerNameEn;
            const lastMsg = isUk ? m.lastMessage : m.lastMessageEn;
            const sched = isUk ? m.scheduledAt : m.scheduledAtEn;

            return (
              <article key={m.id} className="app-list-item">
                <div className="app-list-item--row">
                  <span className="app-monogram app-monogram--accent" aria-hidden="true">
                    {initialsOf(name)}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="app-partner__name">{name}</div>
                    <div className="app-partner__sub">{lastMsg}</div>
                  </div>
                  <span className="app-tag app-tag--accent">
                    {sched ?? (isUk ? 'Розклад не вказано' : 'Not scheduled')}
                  </span>
                </div>

                <div className="btn-row">
                  {chatId ? (
                    <Link href={`/chat/${chatId}`} className="btn btn--primary">
                      <IconMessage size={16} />
                      {isUk ? 'Відкрити чат' : 'Open chat'}
                    </Link>
                  ) : null}
                  <Link href="/schedule" className="btn btn--secondary">
                    <IconCalendar size={16} />
                    {isUk ? 'Розклад' : 'Schedule'}
                  </Link>
                  <Link href="/dashboard" className="btn btn--secondary">
                    <IconBarChart size={16} />
                    {isUk ? 'Дашборд' : 'Dashboard'}
                  </Link>
                  <Link href="/rating" className="btn btn--secondary">
                    <IconStar size={16} />
                    {isUk ? 'Оцінити' : 'Rate'}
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
