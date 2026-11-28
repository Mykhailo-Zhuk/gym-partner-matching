'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  GYMS,
  GOAL_LABEL,
  LEVEL_LABEL,
  previewCards,
  type Goal,
  type Level,
} from '../../lib/mock';
import PartnerCard from '../../components/PartnerCard';

const GOALS: Goal[] = ['MASS', 'CUT', 'STRENGTH', 'ENDURANCE', 'GENERAL'];
const LEVELS: Level[] = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];
const SCHEDULES = ['ранок', 'обід', 'вечір після 18:00', 'будь-який'];
const TITLES = ['Ваша ціль', 'Ваш рівень', 'Зручний графік', 'Ваш зал'];

type Step = 0 | 1 | 2 | 3;

export default function Onboarding() {
  const [step, setStep] = useState<Step>(0);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [schedule, setSchedule] = useState('');
  const [gymId, setGymId] = useState('');
  const [done, setDone] = useState(false);

  const canNext =
    step === 0 ? !!goal : step === 1 ? !!level : step === 2 ? !!schedule : !!gymId;

  const options: Array<{ value: string; label: string }> =
    step === 0
      ? GOALS.map((g) => ({ value: g, label: GOAL_LABEL[g] }))
      : step === 1
      ? LEVELS.map((l) => ({ value: l, label: LEVEL_LABEL[l] }))
      : step === 2
      ? SCHEDULES.map((s) => ({ value: s, label: s }))
      : GYMS.map((g) => ({ value: g.id, label: g.name }));

  const selected = step === 0 ? goal : step === 1 ? level : step === 2 ? schedule : gymId;

  function pick(value: string) {
    if (step === 0) setGoal(value as Goal);
    else if (step === 1) setLevel(value as Level);
    else if (step === 2) setSchedule(value);
    else setGymId(value);
  }

  const cards = done
    ? previewCards({
        goal: goal ?? undefined,
        level: level ?? undefined,
        gymId: gymId || undefined,
      })
    : [];

  return (
    <main id="top" className="app-shell">
      <div className={`wrap app-wrap ${!done ? 'app-wrap--narrow' : ''}`}>
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{done ? 'Підібрані партнери' : 'Анкета профілю'}</h1>
            <p>
              {done
                ? 'Попередній перегляд сумісних кандидатів за обраними параметрами.'
                : 'За 4 кроки налаштуйте ціль, рівень, розклад і клуб для точного підбору пари.'}
            </p>
          </div>
          {!done ? (
            <span className="app-tag mono">Крок {step + 1} з 4</span>
          ) : null}
        </div>

        {!done ? (
          <div className="app-panel app-panel--white">
            <div className="app-steps-bar" aria-hidden="true">
              {[0, 1, 2, 3].map((s) => (
                <span key={s} className={s <= step ? 'is-on' : ''} />
              ))}
            </div>

            <h2>{TITLES[step]}</h2>

            <div className="app-choice-row" role="group" aria-label={TITLES[step]}>
              {options.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  className={`app-choice ${selected === o.value ? 'is-selected' : ''}`}
                  aria-pressed={selected === o.value}
                  onClick={() => pick(o.value)}
                >
                  {o.label}
                </button>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 'var(--s-3)',
                paddingTop: 'var(--s-4)',
                borderTop: '1px solid var(--line)',
              }}
            >
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setStep((step - 1) as Step)}
                disabled={step === 0}
              >
                Назад
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={!canNext}
                  onClick={() => setStep((step + 1) as Step)}
                >
                  Далі
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={!canNext}
                  onClick={() => setDone(true)}
                >
                  Показати партнерів
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {cards.length === 0 ? (
              <div className="app-panel app-panel--white">
                <p>За обраними параметрами збігів не знайдено. Змініть фільтри або перегляньте весь каталог.</p>
              </div>
            ) : (
              <div className="app-cards">
                {cards.map((c, i) => (
                  <PartnerCard key={`${c.firstName}-${i}`} p={c} />
                ))}
              </div>
            )}

            <div className="btn-row">
              <Link href="/matches" className="btn btn--primary">
                Переглянути всіх партнерів
              </Link>
              <button type="button" className="btn btn--secondary" onClick={() => setDone(false)}>
                Змінити параметри
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
