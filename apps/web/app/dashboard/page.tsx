import Link from 'next/link';
import { BADGES, DASHBOARD, THIS_WEEK } from '../../lib/mock';

export default function Dashboard() {
  const stats = [
    { v: String(DASHBOARD.workoutsThisWeek), l: 'Тренувань цього тижня' },
    { v: `${(DASHBOARD.totalKg / 1000).toFixed(1)} т`, l: 'Загальний тоннаж' },
    { v: `${DASHBOARD.streakWeeks}`, l: 'Тижнів поспіль' },
    { v: String(DASHBOARD.withPartner), l: 'Спільних тренувань' },
  ];

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Спільний дашборд</h1>
            <p>Тижневий обʼєм, тоннаж, серія тренувань і досягнення вашої пари.</p>
          </div>
          <div className="app-subnav">
            <Link href="/workouts/new" className="btn btn--primary">
              Додати тренування
            </Link>
            <Link href="/goals/new" className="btn btn--secondary">
              Створити ціль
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
          <h2>Тренування цього тижня</h2>
          <div className="app-panel app-panel--white app-panel--flush">
            <table className="app-table">
              <thead>
                <tr>
                  <th>День</th>
                  <th>Група мʼязів</th>
                  <th className="is-num">Обʼєм</th>
                  <th className="is-num">Тоннаж</th>
                </tr>
              </thead>
              <tbody>
                {THIS_WEEK.map((w) => (
                  <tr key={w.date}>
                    <td style={{ fontWeight: 500 }}>{w.date}</td>
                    <td>{w.type}</td>
                    <td className="is-num mono">
                      {w.sets}×{w.reps} · {w.weightKg} кг
                    </td>
                    <td className="is-num mono" style={{ fontWeight: 500 }}>
                      {w.kg} кг
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="stack-4">
          <h2>Досягнення пари</h2>
          <div className="app-badge-grid">
            {BADGES.map((b, idx) => (
              <div key={b.slug} className={`app-achievement ${b.earned ? '' : 'is-locked'}`}>
                <span className="app-achievement__code">
                  {b.earned ? `ОТРИМАНО · 0${idx + 1}` : `У ПРОЦЕСІ · 0${idx + 1}`}
                </span>
                <div className="app-achievement__title">{b.title}</div>
                <div className="app-achievement__desc">{b.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
