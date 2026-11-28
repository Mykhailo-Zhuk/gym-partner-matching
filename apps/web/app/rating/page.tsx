'use client';

import { useState } from 'react';
import { MY_PAIRS } from '@/lib/mock';

const LABELS = ['Пунктуальність', 'Комунікація', 'Страхування'];

export default function RatingForm() {
  const [pair, setPair] = useState(MY_PAIRS[0]?.id ?? '');
  const [scores, setScores] = useState<number[]>([5, 5, 5]);
  const [comment, setComment] = useState('');
  const [saved, setSaved] = useState(false);

  const partner = MY_PAIRS.find((m) => m.id === pair);

  function submit() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--compact">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Оцінити партнера</h1>
            <p>Залиште оцінку після спільного тренування за трьома критеріями.</p>
          </div>
        </div>

        <div className="app-panel app-panel--white">
          <div className="field">
            <label htmlFor="rating-partner">Партнер</label>
            <select id="rating-partner" value={pair} onChange={(e) => setPair(e.target.value)}>
              {MY_PAIRS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.partnerName}
                </option>
              ))}
            </select>
          </div>

          <div className="stack-4">
            {LABELS.map((label, i) => (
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
                      aria-label={`${label}: ${n} з 5`}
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
            <label htmlFor="rating-comment">Коментар</label>
            <textarea
              id="rating-comment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={`Що сподобалось у роботі з ${
                partner ? partner.partnerName.split(' ')[0] : 'партнером'
              }?`}
            />
          </div>

          <button
            type="button"
            className="btn btn--primary"
            style={{ width: '100%' }}
            onClick={submit}
          >
            {saved ? 'Оцінку збережено' : 'Надіслати оцінку'}
          </button>
        </div>
      </div>
    </main>
  );
}
