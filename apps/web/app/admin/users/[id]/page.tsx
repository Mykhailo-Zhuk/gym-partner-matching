'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ADMIN_USERS, GOAL_LABEL, LEVEL_LABEL } from '@/lib/mock';

export default function AdminUserDetail() {
  const params = useParams<{ id: string }>();
  const found = ADMIN_USERS.find((u) => u.id === params?.id);
  const [status, setStatus] = useState<'ACTIVE' | 'BLOCKED'>(found?.status ?? 'ACTIVE');
  const [reason, setReason] = useState('');

  if (!found) {
    return (
      <main id="top" className="app-shell">
        <div className="wrap app-wrap app-wrap--narrow">
          <div className="app-header">
            <div className="app-header__copy">
              <h1>Користувача не знайдено</h1>
              <p>Акаунт із таким ідентифікатором відсутній у списку.</p>
            </div>
          </div>
          <div className="btn-row">
            <Link href="/admin/users" className="btn btn--secondary">
              До списку користувачів
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (typeof window !== 'undefined' && !localStorage.getItem('gymbros_admin')) {
    return (
      <main id="top" className="app-shell">
        <div className="wrap app-wrap app-wrap--narrow">
          <div className="app-header">
            <div className="app-header__copy">
              <h1>Доступ лише для адміністраторів</h1>
              <p>Авторизуйтеся для керування статусом користувача.</p>
            </div>
          </div>
          <div className="btn-row">
            <Link href="/admin" className="btn btn--primary">
              Увійти
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const blocked = status === 'BLOCKED';

  function toggle() {
    setStatus(blocked ? 'ACTIVE' : 'BLOCKED');
    setReason('');
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{found.name}</h1>
            <p className="mono">{found.email}</p>
          </div>
          <Link href="/admin/users" className="btn btn--secondary">
            Усі користувачі
          </Link>
        </div>

        <div className="app-panel app-panel--white">
          <div className="app-choice-row">
            <span className="app-tag">{LEVEL_LABEL[found.level]}</span>
            <span className="app-tag">{GOAL_LABEL[found.goal]}</span>
            <span className="app-tag">{found.gymName}</span>
            <span className={`app-tag ${found.reports > 0 ? 'app-tag--danger' : ''}`}>
              {found.reports > 0 ? `${found.reports} скарг` : 'Скарг немає'}
            </span>
            <span className={`app-tag ${blocked ? 'app-tag--danger' : 'app-tag--accent'}`}>
              {blocked ? 'Заблокований' : 'Активний'}
            </span>
          </div>

          {blocked ? (
            <div className="stack-4">
              <p className="app-error">Акаунт заблоковано модератором.</p>
              <div className="btn-row">
                <button type="button" className="btn btn--secondary" onClick={toggle}>
                  Розблокувати
                </button>
              </div>
            </div>
          ) : (
            <div className="stack-4">
              <div className="field">
                <label htmlFor="block-reason">Причина блокування</label>
                <input
                  id="block-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Порушення правил спільноти…"
                />
              </div>
              <div className="btn-row">
                <button
                  type="button"
                  className="btn btn--primary app-btn-danger"
                  disabled={!reason.trim()}
                  onClick={toggle}
                >
                  Заблокувати акаунт
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
