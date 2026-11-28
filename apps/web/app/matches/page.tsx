'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useI18n } from '../../lib/i18n';
import {
  CONVERSATIONS,
  GYMS,
  MY_PAIRS,
  getGoalLabel,
  getLevelLabel,
  searchPartners,
  type Goal,
  type Level,
} from '../../lib/mock';
import PartnerCard from '../../components/PartnerCard';
import {
  IconCheck,
  IconInbox,
  IconMessage,
  IconSearch,
  IconUserPlus,
} from '../../components/Icons';

const GOALS: Goal[] = ['MASS', 'CUT', 'STRENGTH', 'ENDURANCE', 'GENERAL'];
const LEVELS: Level[] = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];

export default function Matches() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const [query, setQuery] = useState('');
  const [goal, setGoal] = useState<Goal | ''>('');
  const [level, setLevel] = useState<Level | ''>('');
  const [gymId, setGymId] = useState('');
  const [requested, setRequested] = useState<Set<string>>(() => new Set(['p1']));
  const [toast, setToast] = useState<string | null>(null);

  const pairedIds = new Set(MY_PAIRS.map((m) => m.partnerId));

  const results = searchPartners(
    {
      query: query || undefined,
      goal: goal || undefined,
      level: level || undefined,
      gymId: gymId || undefined,
    },
    12,
  );

  function request(id: string, name: string) {
    setRequested((s) => new Set(s).add(id));
    setToast(
      isUk ? `Запит надіслано: ${name.split(' ')[0]}` : `Request sent: ${name.split(' ')[0]}`,
    );
    setTimeout(() => setToast(null), 2200);
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Партнери для тренувань' : 'Training partners'}</h1>
            <p>
              {isUk
                ? 'Фільтруйте кандидатів за ціллю, рівнем підготовки та клубом SportLife у Києві.'
                : 'Filter candidates by goal, experience level, and SportLife club in Kyiv.'}
            </p>
          </div>
          <div className="app-subnav">
            <Link href="/requests" className="btn btn--secondary">
              <IconInbox size={16} />
              {isUk ? 'Вхідні запити' : 'Incoming requests'}
            </Link>
            <Link href="/onboarding" className="btn btn--primary">
              {isUk ? 'Пройти анкету' : 'Onboarding'}
            </Link>
          </div>
        </div>

        <div className="app-panel">
          <div className="app-filters app-filters--4">
            <div className="field">
              <label htmlFor="filter-search">{isUk ? 'Пошук' : 'Search'}</label>
              <div className="app-input-icon">
                <IconSearch size={15} />
                <input
                  id="filter-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isUk ? 'Імʼя або опис…' : 'Name or bio…'}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="filter-goal">{isUk ? 'Ціль' : 'Goal'}</label>
              <select
                id="filter-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value as Goal | '')}
              >
                <option value="">{isUk ? 'Усі цілі' : 'All goals'}</option>
                {GOALS.map((k) => (
                  <option key={k} value={k}>
                    {getGoalLabel(k, locale)}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="filter-level">{isUk ? 'Рівень' : 'Level'}</label>
              <select
                id="filter-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as Level | '')}
              >
                <option value="">{isUk ? 'Усі рівні' : 'All levels'}</option>
                {LEVELS.map((k) => (
                  <option key={k} value={k}>
                    {getLevelLabel(k, locale)}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="filter-gym">{isUk ? 'Зал' : 'Gym'}</label>
              <select id="filter-gym" value={gymId} onChange={(e) => setGymId(e.target.value)}>
                <option value="">{isUk ? 'Усі зали' : 'All gyms'}</option>
                {GYMS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {isUk ? g.name : g.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                setQuery('');
                setGoal('');
                setLevel('');
                setGymId('');
              }}
            >
              {isUk ? 'Скинути' : 'Reset'}
            </button>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="app-panel app-panel--white">
            <p>
              {isUk
                ? 'За цими фільтрами нікого не знайдено. Спробуйте скинути один із параметрів.'
                : 'No partners match these filters. Try resetting one of the parameters.'}
            </p>
          </div>
        ) : (
          <div className="app-cards">
            {results.map((p) => {
              const isPaired = pairedIds.has(p.id);
              const isSent = requested.has(p.id);
              const gym = GYMS.find((g) => g.id === p.gymId);
              const chatId = CONVERSATIONS.find((c) => c.partnerId === p.id)?.id;

              const statusBadge = isPaired
                ? { label: isUk ? 'У парі' : 'Paired', tone: 'accent' as const }
                : isSent
                ? { label: isUk ? 'Запит' : 'Requested', tone: 'default' as const }
                : { label: isUk ? 'Вільний' : 'Available', tone: 'default' as const };

              return (
                <PartnerCard
                  key={p.id}
                  p={{ ...p, gymName: gym?.name ?? null, gymNameEn: gym?.nameEn ?? null }}
                  statusBadge={statusBadge}
                  action={
                    isPaired && chatId ? (
                      <Link href={`/chat/${chatId}`} className="btn btn--secondary">
                        <IconMessage size={16} />
                        {isUk ? 'Відкрити чат' : 'Open chat'}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className={`btn ${isSent ? 'btn--secondary' : 'btn--primary'}`}
                        disabled={isSent}
                        onClick={() => request(p.id, isUk ? p.name : p.nameEn)}
                      >
                        {isSent ? <IconCheck size={16} /> : <IconUserPlus size={16} />}
                        {isSent
                          ? isUk
                            ? 'Запит надіслано'
                            : 'Request sent'
                          : isUk
                          ? 'Запросити в пару'
                          : 'Invite to pair'}
                      </button>
                    )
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
