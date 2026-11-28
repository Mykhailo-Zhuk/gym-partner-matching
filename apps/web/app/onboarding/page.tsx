'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '../../lib/i18n';
import {
  GYMS,
  ME,
  getGoalLabel,
  getLevelLabel,
  previewCards,
  type Goal,
  type Level,
} from '../../lib/mock';
import PartnerCard from '../../components/PartnerCard';
import { IconArrowRight, IconCheck } from '../../components/Icons';

const GOALS: Goal[] = ['MASS', 'CUT', 'STRENGTH', 'ENDURANCE', 'GENERAL'];
const LEVELS: Level[] = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];

type Step = 0 | 1 | 2 | 3;

export default function Onboarding() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const [step, setStep] = useState<Step>(0);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [schedule, setSchedule] = useState('');
  const [gymId, setGymId] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('gymbros_profile');
      if (raw) {
        const parsed = JSON.parse(raw) as { gymId?: string };
        if (parsed.gymId) setGymId(parsed.gymId);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const schedules = isUk
    ? [
        { value: 'ранок', label: 'ранок' },
        { value: 'обід', label: 'обід' },
        { value: 'вечір після 18:00', label: 'вечір після 18:00' },
        { value: 'будь-який', label: 'будь-який' },
      ]
    : [
        { value: 'ранок', label: 'morning' },
        { value: 'обід', label: 'midday' },
        { value: 'вечір після 18:00', label: 'evening after 18:00' },
        { value: 'будь-який', label: 'anytime' },
      ];

  const titles = isUk
    ? ['Ваша ціль', 'Ваш рівень', 'Зручний графік', 'Ваш зал']
    : ['Your training goal', 'Your level', 'Preferred schedule', 'Your gym'];

  const canNext =
    step === 0 ? !!goal : step === 1 ? !!level : step === 2 ? !!schedule : !!gymId;

  const options: Array<{ value: string; label: string }> =
    step === 0
      ? GOALS.map((g) => ({ value: g, label: getGoalLabel(g, locale) }))
      : step === 1
      ? LEVELS.map((l) => ({ value: l, label: getLevelLabel(l, locale) }))
      : step === 2
      ? schedules
      : GYMS.map((g) => ({ value: g.id, label: isUk ? g.name : g.nameEn }));

  const selected = step === 0 ? goal : step === 1 ? level : step === 2 ? schedule : gymId;

  function pick(value: string) {
    if (step === 0) setGoal(value as Goal);
    else if (step === 1) setLevel(value as Level);
    else if (step === 2) setSchedule(value);
    else setGymId(value);
  }

  function finish() {
    try {
      const raw = localStorage.getItem('gymbros_profile');
      const prev = raw ? JSON.parse(raw) : ME;
      localStorage.setItem(
        'gymbros_profile',
        JSON.stringify({
          ...prev,
          goal: goal ?? prev.goal,
          level: level ?? prev.level,
          schedule: schedule || prev.schedule,
          gymId: gymId || prev.gymId,
        }),
      );
    } catch {
      // Ignore storage errors
    }
    setDone(true);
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
            <h1>
              {done
                ? isUk
                  ? 'Підібрані партнери'
                  : 'Matched partners'
                : isUk
                ? 'Анкета профілю'
                : 'Profile onboarding'}
            </h1>
            <p>
              {done
                ? isUk
                  ? 'Попередній перегляд сумісних кандидатів за обраними параметрами.'
                  : 'Preview of compatible training partners based on your answers.'
                : isUk
                ? 'За 4 кроки налаштуйте ціль, рівень, розклад і клуб для точного підбору пари.'
                : 'Configure your goal, level, schedule, and gym in 4 quick steps.'}
            </p>
          </div>
          {!done ? (
            <span className="app-tag mono">
              {isUk ? `Крок ${step + 1} з 4` : `Step ${step + 1} of 4`}
            </span>
          ) : null}
        </div>

        {!done ? (
          <div className="app-panel app-panel--white">
            <div className="app-steps-bar" aria-hidden="true">
              {[0, 1, 2, 3].map((s) => (
                <span key={s} className={s <= step ? 'is-on' : ''} />
              ))}
            </div>

            <h2>{titles[step]}</h2>

            <div className="app-choice-row" role="group" aria-label={titles[step]}>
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
                {isUk ? 'Назад' : 'Back'}
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={!canNext}
                  onClick={() => setStep((step + 1) as Step)}
                >
                  {isUk ? 'Далі' : 'Next'}
                  <IconArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={!canNext}
                  onClick={finish}
                >
                  <IconCheck size={14} />
                  {isUk ? 'Показати партнерів' : 'Show partners'}
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {cards.length === 0 ? (
              <div className="app-panel app-panel--white">
                <p>
                  {isUk
                    ? 'За обраними параметрами збігів не знайдено. Змініть фільтри або перегляньте весь каталог.'
                    : 'No exact matches found for those filters. Adjust your choices or browse the full catalog.'}
                </p>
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
                {isUk ? 'Переглянути всіх партнерів' : 'Browse all partners'}
                <IconArrowRight size={14} />
              </Link>
              <button type="button" className="btn btn--secondary" onClick={() => setDone(false)}>
                {isUk ? 'Змінити параметри' : 'Edit preferences'}
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
