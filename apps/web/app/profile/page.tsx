'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { GYMS, GOAL_LABEL, LEVEL_LABEL, ME, type Goal, type Level } from '../../lib/mock';

interface ProfileState {
  name: string;
  avatar: string;
  level: Level;
  goal: Goal;
  schedule: string;
  gymId: string;
  bio: string;
}

const STORAGE = 'gymbros_profile';
const MONOGRAMS = ['ТР', 'GB', 'СЛ', 'КВ', 'ПР', 'ФТ'];

export default function Profile() {
  const [p, setP] = useState<ProfileState>(ME);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) setP({ ...ME, ...JSON.parse(raw) });
    } catch {
      // Ignore malformed local storage
    }
  }, []);

  function update<K extends keyof ProfileState>(k: K, v: ProfileState[K]) {
    setP((prev) => ({ ...prev, [k]: v }));
  }

  function save() {
    localStorage.setItem(STORAGE, JSON.stringify(p));
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Ваш профіль</h1>
            <p>Налаштуйте ціль, рівень, графік і зал для підбору партнерів.</p>
          </div>
          <Link href="/profile/preview" className="btn btn--secondary">
            Превʼю профілю
          </Link>
        </div>

        <div className="app-panel app-panel--white">
          <div className="stack-2">
            <span className="t-small muted">Позначка профілю</span>
            <div className="app-choice-row">
              {MONOGRAMS.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => update('avatar', code)}
                  className={`app-choice mono ${p.avatar === code ? 'is-selected' : ''}`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="profile-name">Імʼя</label>
            <input
              id="profile-name"
              value={p.name}
              onChange={(e) => update('name', e.target.value)}
            />
          </div>

          <div className="app-form-grid">
            <div className="field">
              <label htmlFor="profile-level">Рівень</label>
              <select
                id="profile-level"
                value={p.level}
                onChange={(e) => update('level', e.target.value as Level)}
              >
                {Object.entries(LEVEL_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="profile-goal">Ціль</label>
              <select
                id="profile-goal"
                value={p.goal}
                onChange={(e) => update('goal', e.target.value as Goal)}
              >
                {Object.entries(GOAL_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="profile-schedule">Графік</label>
              <input
                id="profile-schedule"
                value={p.schedule}
                onChange={(e) => update('schedule', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="profile-gym">Зал</label>
              <select
                id="profile-gym"
                value={p.gymId}
                onChange={(e) => update('gymId', e.target.value)}
              >
                {GYMS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="profile-bio">Про себе</label>
            <textarea
              id="profile-bio"
              rows={3}
              value={p.bio}
              onChange={(e) => update('bio', e.target.value)}
            />
          </div>

          <div className="btn-row">
            <button type="button" className="btn btn--primary" onClick={save}>
              {saved ? 'Збережено' : 'Зберегти зміни'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
