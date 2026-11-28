'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { MY_PAIRS } from '@/lib/mock';
import { IconCheck, IconStar } from '@/components/Icons';

export default function RatingForm() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const labels = isUk
    ? ['Пунктуальність', 'Комунікація', 'Страхування']
    : ['Punctuality', 'Communication', 'Spotting'];

  const [pair, setPair] = useState(MY_PAIRS[0]?.id ?? '');
  const [scores, setScores] = useState<number[]>([5, 5, 5]);
  const [comment, setComment] = useState('');
  const [saved, setSaved] = useState(false);

  const partner = MY_PAIRS.find((m) => m.id === pair);
  const partnerFirst = partner
    ? (isUk ? partner.partnerName : partner.partnerNameEn).split(' ')[0]
    : isUk
    ? 'партнером'
    : 'your partner';

  function submit() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--compact">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Оцінити партнера' : 'Rate partner'}</h1>
            <p>
              {isUk
                ? 'Залиште оцінку після спільного тренування за трьома критеріями.'
                : 'Leave feedback after a paired session across three criteria.'}
            </p>
          </div>
        </div>

        <div className="app-panel app-panel--white">
          <div className="field">
            <label htmlFor="rating-partner">{isUk ? 'Партнер' : 'Partner'}</label>
            <select id="rating-partner" value={pair} onChange={(e) => setPair(e.target.value)}>
              {MY_PAIRS.map((m) => (
                <option key={m.id} value={m.id}>
                  {isUk ? m.partnerName : m.partnerNameEn}
                </option>
              ))}
            </select>
          </div>

          <div className="stack-4">
            {labels.map((label, i) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--s-3)',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontWeight: 500 }}>{label}</span>
                <div style={{ display: 'flex', gap: 'var(--s-2)' }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`app-choice mono ${scores[i] >= n ? 'is-selected' : ''}`}
                      style={{ minWidth: 44, padding: 0 }}
                      aria-label={isUk ? `${label}: ${n} з 5` : `${label}: ${n} of 5`}
                      onClick={() =>
                        setScores((s) => s.map((v, idx) => (idx === i ? n : v)))
                      }
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="field">
            <label htmlFor="rating-comment">{isUk ? 'Коментар' : 'Comment'}</label>
            <textarea
              id="rating-comment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={
                isUk
                  ? `Що сподобалось у роботі з ${partnerFirst}?`
                  : `How was your session with ${partnerFirst}?`
              }
            />
          </div>

          <button
            type="button"
            className="btn btn--primary"
            style={{ width: '100%' }}
            onClick={submit}
          >
            {saved ? <IconCheck size={16} /> : <IconStar size={16} />}
            {saved
              ? isUk
                ? 'Оцінку збережено'
                : 'Rating saved'
              : isUk
              ? 'Надіслати оцінку'
              : 'Submit rating'}
          </button>
        </div>
      </div>
    </main>
  );
}
