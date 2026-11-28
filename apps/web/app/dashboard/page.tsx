'use client';

import Link from 'next/link';
import { useI18n } from '../../lib/i18n';
import { BADGES, DASHBOARD, THIS_WEEK, type BadgeIconKey } from '../../lib/mock';
import {
  IconAward,
  IconDumbbell,
  IconFlame,
  IconStar,
  IconTarget,
  IconUsers,
} from '../../components/Icons';

function BadgeIcon({ kind }: { kind: BadgeIconKey }) {
  switch (kind) {
    case 'award':
      return <IconAward size={15} />;
    case 'dumbbell':
      return <IconDumbbell size={15} />;
    case 'flame':
      return <IconFlame size={15} />;
    case 'target':
      return <IconTarget size={15} />;
    case 'star':
      return <IconStar size={15} />;
    case 'users':
      return <IconUsers size={15} />;
  }
}

export default function Dashboard() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const stats = [
    {
      v: String(DASHBOARD.workoutsThisWeek),
      l: isUk ? 'Тренувань цього тижня' : 'Sessions this week',
    },
    {
      v: `${(DASHBOARD.totalKg / 1000).toFixed(1)} ${isUk ? 'т' : 't'}`,
      l: isUk ? 'Загальний тоннаж' : 'Total tonnage',
    },
    {
      v: `${DASHBOARD.streakWeeks}`,
      l: isUk ? 'Тижнів поспіль' : 'Weeks streak',
    },
    {
      v: String(DASHBOARD.withPartner),
      l: isUk ? 'Спільних тренувань' : 'With partner',
    },
  ];

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Спільний дашборд' : 'Shared dashboard'}</h1>
            <p>
              {isUk
                ? 'Тижневий обʼєм, тоннаж, серія тренувань і досягнення вашої пари.'
                : 'Weekly volume, tonnage, training streak, and your pair achievements.'}
            </p>
          </div>
          <div className="app-subnav">
            <Link href="/workouts/new" className="btn btn--primary">
              <IconDumbbell size={16} />
              {isUk ? 'Додати тренування' : 'Log workout'}
            </Link>
            <Link href="/goals/new" className="btn btn--secondary">
              <IconTarget size={16} />
              {isUk ? 'Створити ціль' : 'New goal'}
            </Link>
          </div>
        </div>

        <div className="app-stat-grid">
          {stats.map((s) => (
            <div key={s.l} className="app-stat">
              <div className="app-stat__value">{s.v}</div>
              <div className="app-stat__label">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="stack-4">
          <h2>{isUk ? 'Тренування цього тижня' : 'Workouts this week'}</h2>
          <div className="app-panel app-panel--white app-panel--flush">
            <table className="app-table">
              <thead>
                <tr>
                  <th>{isUk ? 'День' : 'Day'}</th>
                  <th>{isUk ? 'Група мʼязів' : 'Muscle group'}</th>
                  <th className="is-num">{isUk ? 'Обʼєм' : 'Volume'}</th>
                  <th className="is-num">{isUk ? 'Тоннаж' : 'Tonnage'}</th>
                </tr>
              </thead>
              <tbody>
                {THIS_WEEK.map((w) => (
                  <tr key={w.date}>
                    <td style={{ fontWeight: 500 }}>{isUk ? w.date : w.dateEn}</td>
                    <td>{isUk ? w.type : w.typeEn}</td>
                    <td className="is-num mono">
                      {w.sets}×{w.reps} · {w.weightKg} {isUk ? 'кг' : 'kg'}
                    </td>
                    <td className="is-num mono" style={{ fontWeight: 500 }}>
                      {w.kg} {isUk ? 'кг' : 'kg'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="stack-4">
          <h2>{isUk ? 'Досягнення пари' : 'Pair achievements'}</h2>
          <div className="app-badge-grid">
            {BADGES.map((b, idx) => (
              <div key={b.slug} className={`app-achievement ${b.earned ? '' : 'is-locked'}`}>
                <div className="app-badge-head">
                  <span className="app-achievement__code">
                    {b.earned
                      ? isUk
                        ? `ОТРИМАНО · 0${idx + 1}`
                        : `EARNED · 0${idx + 1}`
                      : isUk
                      ? `У ПРОЦЕСІ · 0${idx + 1}`
                      : `IN PROGRESS · 0${idx + 1}`}
                  </span>
                  <span className="app-badge-icon" aria-hidden="true">
                    <BadgeIcon kind={b.icon} />
                  </span>
                </div>
                <div className="app-achievement__title">{isUk ? b.title : b.titleEn}</div>
                <div className="app-achievement__desc">
                  {isUk ? b.description : b.descriptionEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
