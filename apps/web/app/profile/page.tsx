'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '../../lib/i18n';
import {
  GYMS,
  ME,
  getGoalLabel,
  getLevelLabel,
  type Goal,
  type Level,
} from '../../lib/mock';
import { IconCheck, IconUser } from '../../components/Icons';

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
const LEVELS: Level[] = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];
const GOALS: Goal[] = ['MASS', 'CUT', 'STRENGTH', 'ENDURANCE', 'GENERAL'];

export default function Profile() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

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
            <h1>{isUk ? 'Ваш профіль' : 'Your profile'}</h1>
            <p>
              {isUk
                ? 'Налаштуйте ціль, рівень, графік і зал для підбору партнерів.'
                : 'Configure your goal, level, schedule, and gym for partner matching.'}
            </p>
          </div>
          <Link href="/profile/preview" className="btn btn--secondary">
            <IconUser size={16} />
            {isUk ? 'Превʼю профілю' : 'Profile preview'}
          </Link>
        </div>

        <div className="app-panel app-panel--white">
          <div className="stack-2">
            <span className="t-small muted">{isUk ? 'Позначка профілю' : 'Profile monogram'}</span>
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
            <label htmlFor="profile-name">{isUk ? 'Імʼя' : 'Name'}</label>
            <input
              id="profile-name"
              value={p.name}
              onChange={(e) => update('name', e.target.value)}
            />
          </div>

          <div className="app-form-grid">
            <div className="field">
              <label htmlFor="profile-level">{isUk ? 'Рівень' : 'Level'}</label>
              <select
                id="profile-level"
                value={p.level}
                onChange={(e) => update('level', e.target.value as Level)}
              >
                {LEVELS.map((k) => (
                  <option key={k} value={k}>
                    {getLevelLabel(k, locale)}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="profile-goal">{isUk ? 'Ціль' : 'Goal'}</label>
              <select
                id="profile-goal"
                value={p.goal}
                onChange={(e) => update('goal', e.target.value as Goal)}
              >
                {GOALS.map((k) => (
                  <option key={k} value={k}>
                    {getGoalLabel(k, locale)}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="profile-schedule">{isUk ? 'Графік' : 'Schedule'}</label>
              <input
                id="profile-schedule"
                value={p.schedule}
                onChange={(e) => update('schedule', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="profile-gym">{isUk ? 'Зал' : 'Gym'}</label>
              <select
                id="profile-gym"
                value={p.gymId}
                onChange={(e) => update('gymId', e.target.value)}
              >
                {GYMS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {isUk ? g.name : g.nameEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="profile-bio">{isUk ? 'Про себе' : 'About'}</label>
            <textarea
              id="profile-bio"
              rows={3}
              value={p.bio}
              onChange={(e) => update('bio', e.target.value)}
            />
          </div>

          <div className="btn-row">
            <button type="button" className="btn btn--primary" onClick={save}>
              <IconCheck size={16} />
              {saved ? (isUk ? 'Збережено' : 'Saved') : isUk ? 'Зберегти зміни' : 'Save changes'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
