'use client';

import { useState } from 'react';
import { SCHEDULE } from '@/lib/mock';

const DAYS = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', 'Пʼятниця', 'Субота', 'Неділя'];

export default function Schedule() {
  const [slots, setSlots] = useState(SCHEDULE);
  const [day, setDay] = useState(DAYS[0]);
  const [time, setTime] = useState('19:00');
  const [toast, setToast] = useState<string | null>(null);

  function add() {
    setSlots((s) => [...s, { id: 'local-' + Date.now(), day, time, partnerName: 'Ваш партнер' }]);
    setToast(`Заплановано: ${day} о ${time}`);
    setTimeout(() => setToast(null), 2000);
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Розклад тренувань</h1>
            <p>Заплановані спільні сесії з активними партнерами на тиждень.</p>
          </div>
          <span className="app-tag mono">{slots.length} сесій</span>
        </div>

        <div className="app-panel">
          <div className="app-filters" style={{ gridTemplateColumns: '1fr 1fr auto' }}>
            <div className="field">
              <label htmlFor="sched-day">День</label>
              <select id="sched-day" value={day} onChange={(e) => setDay(e.target.value)}>
                {DAYS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="sched-time">Час</label>
              <input
                id="sched-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
            <button type="button" className="btn btn--primary" onClick={add}>
              Додати тренування
            </button>
          </div>
        </div>

        {slots.length === 0 ? (
          <div className="app-panel app-panel--white">
            <p>Розклад порожній. Додайте перше спільне тренування вище.</p>
          </div>
        ) : (
          <div className="app-list">
            {slots.map((s) => (
              <div key={s.id} className="app-list-item app-list-item--row">
                <div style={{ fontWeight: 500, minWidth: 130 }}>{s.day}</div>
                <span className="app-tag app-tag--accent mono">{s.time}</span>
                <div style={{ flex: 1, color: 'var(--muted)' }}>{s.partnerName}</div>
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
