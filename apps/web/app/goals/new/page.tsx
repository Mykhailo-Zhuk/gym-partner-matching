'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { GOAL_METRICS } from '@/lib/mock';
import { IconBarChart, IconCheck, IconTarget } from '@/components/Icons';

const DUE_UK = ['2 тижні', '1 місяць', '2 місяці'];
const DUE_EN = ['2 weeks', '1 month', '2 months'];

export default function GoalForm() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';
  const dueList = isUk ? DUE_UK : DUE_EN;

  const [title, setTitle] = useState(isUk ? 'Спільна мета' : 'Shared goal');
  const [metric, setMetric] = useState(GOAL_METRICS[1]);
  const [target, setTarget] = useState(10000);
  const [dueIdx, setDueIdx] = useState(1);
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
            <h1>{isUk ? 'Спільна мета' : 'Shared goal'}</h1>
            <p>
              {isUk
                ? 'Задайте цільовий показник для пари та строк досягнення.'
                : 'Set a target metric and deadline for your training pair.'}
            </p>
          </div>
          <Link href="/dashboard" className="btn btn--secondary">
            <IconBarChart size={16} />
            {isUk ? 'До дашборду' : 'Dashboard'}
          </Link>
        </div>

        <div className="app-panel app-panel--white">
          <div className="field">
            <label htmlFor="goal-title">{isUk ? 'Назва' : 'Title'}</label>
            <input
              id="goal-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="goal-metric">{isUk ? 'Метрика' : 'Metric'}</label>
            <select
              id="goal-metric"
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
            >
              {GOAL_METRICS.map((m) => (
                <option key={m} value={m}>
                  {m === 'TOTAL_KG'
                    ? isUk
                      ? 'Загальний тоннаж, кг'
                      : 'Total tonnage, kg'
                    : isUk
                    ? 'Кількість тренувань'
                    : 'Workout count'}
                </option>
              ))}
            </select>
          </div>

          <div className="app-form-grid">
            <div className="field">
              <label htmlFor="goal-target">{isUk ? 'Цільове значення' : 'Target value'}</label>
              <input
                id="goal-target"
                type="number"
                value={target}
                onChange={(e) => setTarget(+e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="goal-due">{isUk ? 'Строк' : 'Timeframe'}</label>
              <select
                id="goal-due"
                value={dueIdx}
                onChange={(e) => setDueIdx(Number(e.target.value))}
              >
                {dueList.map((d, i) => (
                  <option key={d} value={i}>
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
            {saved ? <IconCheck size={16} /> : <IconTarget size={16} />}
            {saved
              ? isUk
                ? 'Ціль створено'
                : 'Goal created'
              : isUk
              ? 'Створити ціль'
              : 'Create goal'}
          </button>
        </div>
      </div>
    </main>
  );
}
