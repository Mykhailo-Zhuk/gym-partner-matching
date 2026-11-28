'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { SCHEDULE } from '@/lib/mock';
import { IconCalendar } from '@/components/Icons';

const DAYS_UK = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', 'Пʼятниця', 'Субота', 'Неділя'];
const DAYS_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function Schedule() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const days = isUk ? DAYS_UK : DAYS_EN;
  const [slots, setSlots] = useState(SCHEDULE);
  const [dayIdx, setDayIdx] = useState(0);
  const [time, setTime] = useState('19:00');
  const [toast, setToast] = useState<string | null>(null);

  function add() {
    const dayUk = DAYS_UK[dayIdx];
    const dayEn = DAYS_EN[dayIdx];
    setSlots((s) => [
      ...s,
      {
        id: 'local-' + Date.now(),
        day: dayUk,
        dayEn,
        time,
        partnerName: 'Ваш партнер',
        partnerNameEn: 'Your partner',
      },
    ]);
    setToast(isUk ? `Заплановано: ${dayUk} о ${time}` : `Scheduled: ${dayEn} at ${time}`);
    setTimeout(() => setToast(null), 2000);
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Розклад тренувань' : 'Training schedule'}</h1>
            <p>
              {isUk
                ? 'Заплановані спільні сесії з активними партнерами на тиждень.'
                : 'Planned paired sessions with your active partners for the week.'}
            </p>
          </div>
          <span className="app-tag mono">
            {isUk ? `${slots.length} сесій` : `${slots.length} sessions`}
          </span>
        </div>

        <div className="app-panel">
          <div className="app-filters" style={{ gridTemplateColumns: '1fr 1fr auto' }}>
            <div className="field">
              <label htmlFor="sched-day">{isUk ? 'День' : 'Day'}</label>
              <select
                id="sched-day"
                value={dayIdx}
                onChange={(e) => setDayIdx(Number(e.target.value))}
              >
                {days.map((d, i) => (
                  <option key={d} value={i}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="sched-time">{isUk ? 'Час' : 'Time'}</label>
              <input
                id="sched-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
            <button type="button" className="btn btn--primary" onClick={add}>
              <IconCalendar size={16} />
              {isUk ? 'Додати тренування' : 'Add session'}
            </button>
          </div>
        </div>

        {slots.length === 0 ? (
          <div className="app-panel app-panel--white">
            <p>
              {isUk
                ? 'Розклад порожній. Додайте перше спільне тренування вище.'
                : 'Schedule is empty. Add your first paired session above.'}
            </p>
          </div>
        ) : (
          <div className="app-list">
            {slots.map((s) => (
              <div key={s.id} className="app-list-item app-list-item--row">
                <div style={{ fontWeight: 500, minWidth: 130 }}>{isUk ? s.day : s.dayEn}</div>
                <span className="app-tag app-tag--accent mono">{s.time}</span>
                <div style={{ flex: 1, color: 'var(--muted)' }}>
                  {isUk ? s.partnerName : s.partnerNameEn}
                </div>
              </div>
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
