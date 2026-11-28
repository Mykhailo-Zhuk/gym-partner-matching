'use client';

import { useState } from 'react';
import Link from 'next/link';
import { WORKOUT_TYPES } from '@/lib/mock';

export default function WorkoutForm() {
  const [type, setType] = useState(WORKOUT_TYPES[0]);
  const [sets, setSets] = useState(4);
  const [reps, setReps] = useState(10);
  const [weight, setWeight] = useState(80);
  const [saved, setSaved] = useState(false);

  const kg = sets * (reps || 1) * weight;

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--compact">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Додати тренування</h1>
            <p>Запишіть підходи та робочу вагу, щоб оновити спільний тоннаж пари.</p>
          </div>
          <Link href="/dashboard" className="btn btn--secondary">
            До дашборду
          </Link>
        </div>

        <div className="app-panel app-panel--white">
          <div className="field">
            <label htmlFor="workout-type">Група мʼязів</label>
            <select
              id="workout-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              {WORKOUT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="app-form-grid app-form-grid--3">
            <div className="field">
              <label htmlFor="workout-sets">Підходи</label>
              <input
                id="workout-sets"
                type="number"
                min={1}
                value={sets}
                onChange={(e) => setSets(+e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="workout-reps">Повтори</label>
              <input
                id="workout-reps"
                type="number"
                min={1}
                value={reps}
                onChange={(e) => setReps(+e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="workout-weight">Вага, кг</label>
              <input
                id="workout-weight"
                type="number"
                min={0}
                value={weight}
                onChange={(e) => setWeight(+e.target.value)}
              />
            </div>
          </div>

          <div className="app-stat">
            <div className="app-stat__value">{kg} кг</div>
            <div className="app-stat__label">Тоннаж цього підходу</div>
          </div>

          <button
            type="button"
            className="btn btn--primary"
            style={{ width: '100%' }}
            onClick={save}
          >
            {saved ? 'Тренування збережено' : 'Зберегти тренування'}
          </button>
        </div>
      </div>
    </main>
  );
}
