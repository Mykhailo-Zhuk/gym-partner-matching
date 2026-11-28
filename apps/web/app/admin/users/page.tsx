'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ADMIN_USERS, GOAL_LABEL, LEVEL_LABEL } from '@/lib/mock';

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const router = useRouter();

  if (typeof window !== 'undefined' && !localStorage.getItem('gymbros_admin')) {
    return (
      <main id="top" className="app-shell">
        <div className="wrap app-wrap app-wrap--narrow">
          <div className="app-header">
            <div className="app-header__copy">
              <h1>Доступ лише для адміністраторів</h1>
              <p>Увійдіть під обліковим записом модератора для перегляду списку.</p>
            </div>
          </div>
          <div className="btn-row">
            <Link href="/admin" className="btn btn--primary">
              Увійти як адміністратор
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const rows = ADMIN_USERS.filter((u) => {
    const q = search.toLowerCase();
    return !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Користувачі</h1>
            <p>Модерація акаунтів: пошук, перегляд статусу та керування блокуваннями.</p>
          </div>
          <span className="app-tag mono">{rows.length} акаунтів</span>
        </div>

        <div className="field">
          <label htmlFor="admin-search">Пошук за імʼям або email</label>
          <input
            id="admin-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Введіть імʼя або email…"
          />
        </div>

        <div className="app-list">
          {rows.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => router.push(`/admin/users/${u.id}`)}
              className="app-list-item app-list-item--row app-list-item--link"
              style={{ textAlign: 'left', cursor: 'pointer', width: '100%' }}
            >
              <div style={{ flex: '1 1 220px' }}>
                <div className="app-partner__name">{u.name}</div>
                <div className="app-partner__sub mono">{u.email}</div>
              </div>
              <span
                className={`app-tag ${
                  u.status === 'BLOCKED' ? 'app-tag--danger' : 'app-tag--accent'
                }`}
              >
                {u.status === 'BLOCKED' ? 'Заблокований' : 'Активний'}
              </span>
              <span className="app-tag">
                {LEVEL_LABEL[u.level]} · {GOAL_LABEL[u.goal]}
              </span>
              <span className={`app-tag ${u.reports > 0 ? 'app-tag--danger' : ''}`}>
                {u.reports > 0 ? `${u.reports} скарг` : 'Без скарг'}
              </span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
