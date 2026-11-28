'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GOAL_METRICS } from '@/lib/mock';

const DUE = ['2 тижні', '1 місяць', '2 місяці'];

export default function GoalForm() {
  const [title, setTitle] = useState('Спільна мета');
  const [metric, setMetric] = useState(GOAL_METRICS[1]);
  const [target, setTarget] = useState(10000);
  const [due, setDue] = useState('1 місяць');
  const [saved, setSaved] = useState(false);

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--compact">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Спільна мета</h1>
            <p>Задайте цільовий показник для пари та строк досягнення.</p>
          </div>
          <Link href="/dashboard" className="btn btn--secondary">
            До дашборду
          </Link>
        </div>

        <div className="app-panel app-panel--white">
          <div className="field">
            <label htmlFor="goal-title">Назва</label>
            <input
              id="goal-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="goal-metric">Метрика</label>
            <select
              id="goal-metric"
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
            >
              {GOAL_METRICS.map((m) => (
                <option key={m} value={m}>
                  {m === 'TOTAL_KG' ? 'Загальний тоннаж, кг' : 'Кількість тренувань'}
                </option>
              ))}
            </select>
          </div>

          <div className="app-form-grid">
            <div className="field">
              <label htmlFor="goal-target">Цільове значення</label>
              <input
                id="goal-target"
                type="number"
                value={target}
                onChange={(e) => setTarget(+e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="goal-due">Строк</label>
              <select id="goal-due" value={due} onChange={(e) => setDue(e.target.value)}>
                {DUE.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--primary"
            style={{ width: '100%' }}
            onClick={save}
          >
            {saved ? 'Ціль створено' : 'Створити ціль'}
          </button>
        </div>
      </div>
    </main>
  );
}
