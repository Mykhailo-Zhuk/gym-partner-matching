'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  GYMS,
  GOAL_LABEL,
  LEVEL_LABEL,
  searchPartners,
  type Goal,
  type Level,
} from '../../lib/mock';
import PartnerCard from '../../components/PartnerCard';

export default function Matches() {
  const [goal, setGoal] = useState<Goal | ''>('');
  const [level, setLevel] = useState<Level | ''>('');
  const [gymId, setGymId] = useState('');
  const [requested, setRequested] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);

  const results = searchPartners(
    { goal: goal || undefined, level: level || undefined, gymId: gymId || undefined },
    12,
  );

  function request(id: string, name: string) {
    setRequested((s) => new Set(s).add(id));
    setToast(`Запит надіслано: ${name.split(' ')[0]}`);
    setTimeout(() => setToast(null), 2200);
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Партнери для тренувань</h1>
            <p>Фільтруйте кандидатів за ціллю, рівнем підготовки та клубом SportLife у Києві.</p>
          </div>
          <div className="app-subnav">
            <Link href="/requests" className="btn btn--secondary">
              Вхідні запити
            </Link>
            <Link href="/onboarding" className="btn btn--primary">
              Пройти анкету
            </Link>
          </div>
        </div>

        <div className="app-panel">
          <div className="app-filters">
            <div className="field">
              <label htmlFor="filter-goal">Ціль</label>
              <select
                id="filter-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value as Goal | '')}
              >
                <option value="">Усі цілі</option>
                {Object.entries(GOAL_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="filter-level">Рівень</label>
              <select
                id="filter-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as Level | '')}
              >
                <option value="">Усі рівні</option>
                {Object.entries(LEVEL_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="filter-gym">Зал</label>
              <select id="filter-gym" value={gymId} onChange={(e) => setGymId(e.target.value)}>
                <option value="">Усі зали</option>
                {GYMS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                setGoal('');
                setLevel('');
                setGymId('');
              }}
            >
              Скинути
            </button>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="app-panel app-panel--white">
            <p>За цими фільтрами нікого не знайдено. Спробуйте скинути один із параметрів.</p>
          </div>
        ) : (
          <div className="app-cards">
            {results.map((p) => {
              const isSent = requested.has(p.id);
              return (
                <PartnerCard
                  key={p.id}
                  p={{ ...p, gymName: GYMS.find((g) => g.id === p.gymId)?.name }}
                  action={
                    <button
                      type="button"
                      className={`btn ${isSent ? 'btn--secondary' : 'btn--primary'}`}
                      disabled={isSent}
                      onClick={() => request(p.id, p.name)}
                    >
                      {isSent ? 'Запит надіслано' : 'Запросити в пару'}
                    </button>
                  }
                />
              );
            })}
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
