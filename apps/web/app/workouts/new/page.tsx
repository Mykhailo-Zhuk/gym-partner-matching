'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { WORKOUT_TYPES, WORKOUT_TYPES_EN } from '@/lib/mock';
import { IconBarChart, IconCheck, IconDumbbell } from '@/components/Icons';

export default function WorkoutForm() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';
  const types = isUk ? WORKOUT_TYPES : WORKOUT_TYPES_EN;

  const [typeIdx, setTypeIdx] = useState(0);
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
            <h1>{isUk ? 'Додати тренування' : 'Log workout'}</h1>
            <p>
              {isUk
                ? 'Запишіть підходи та робочу вагу, щоб оновити спільний тоннаж пари.'
                : 'Record sets and working weight to update your pair tonnage.'}
            </p>
          </div>
          <Link href="/dashboard" className="btn btn--secondary">
            <IconBarChart size={16} />
            {isUk ? 'До дашборду' : 'Dashboard'}
          </Link>
        </div>

        <div className="app-panel app-panel--white">
          <div className="field">
            <label htmlFor="workout-type">{isUk ? 'Група мʼязів' : 'Muscle group'}</label>
            <select
              id="workout-type"
              value={typeIdx}
              onChange={(e) => setTypeIdx(Number(e.target.value))}
            >
              {types.map((t, i) => (
                <option key={t} value={i}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="app-form-grid app-form-grid--3">
            <div className="field">
              <label htmlFor="workout-sets">{isUk ? 'Підходи' : 'Sets'}</label>
              <input
                id="workout-sets"
                type="number"
                min={1}
                value={sets}
                onChange={(e) => setSets(+e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="workout-reps">{isUk ? 'Повтори' : 'Reps'}</label>
              <input
                id="workout-reps"
                type="number"
                min={1}
                value={reps}
                onChange={(e) => setReps(+e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="workout-weight">{isUk ? 'Вага, кг' : 'Weight, kg'}</label>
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
            <div className="app-stat__value">
              {kg} {isUk ? 'кг' : 'kg'}
            </div>
            <div className="app-stat__label">
              {isUk ? 'Тоннаж цього підходу' : 'Session tonnage'}
            </div>
          </div>

          <button
            type="button"
            className="btn btn--primary"
            style={{ width: '100%' }}
            onClick={save}
          >
            {saved ? <IconCheck size={16} /> : <IconDumbbell size={16} />}
            {saved
              ? isUk
                ? 'Тренування збережено'
                : 'Workout saved'
              : isUk
              ? 'Зберегти тренування'
              : 'Save workout'}
          </button>
        </div>
      </div>
    </main>
  );
}
