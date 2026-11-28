'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { ADMIN_USERS, getGoalLabel, getLevelLabel } from '@/lib/mock';
import { IconSearch, IconShield } from '@/components/Icons';

export default function AdminUsers() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';
  const [search, setSearch] = useState('');
  const router = useRouter();

  if (typeof window !== 'undefined' && !localStorage.getItem('gymbros_admin')) {
    return (
      <main id="top" className="app-shell">
        <div className="wrap app-wrap app-wrap--narrow">
          <div className="app-header">
            <div className="app-header__copy">
              <h1>{isUk ? 'Доступ лише для адміністраторів' : 'Admin access required'}</h1>
              <p>
                {isUk
                  ? 'Увійдіть під обліковим записом модератора для перегляду списку.'
                  : 'Sign in with a moderator account to view the user list.'}
              </p>
            </div>
          </div>
          <div className="btn-row">
            <Link href="/admin" className="btn btn--primary">
              <IconShield size={16} />
              {isUk ? 'Увійти як адміністратор' : 'Admin sign in'}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const rows = ADMIN_USERS.filter((u) => {
    const q = search.toLowerCase();
    return (
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.nameEn.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    );
  });

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Користувачі' : 'Users'}</h1>
            <p>
              {isUk
                ? 'Модерація акаунтів: пошук, перегляд статусу та керування блокуваннями.'
                : 'Account moderation: search, inspect status, and manage blocks.'}
            </p>
          </div>
          <span className="app-tag mono">
            {isUk ? `${rows.length} акаунтів` : `${rows.length} accounts`}
          </span>
        </div>

        <div className="field">
          <label htmlFor="admin-search">
            {isUk ? 'Пошук за імʼям або email' : 'Search by name or email'}
          </label>
          <div className="app-input-icon">
            <IconSearch size={15} />
            <input
              id="admin-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isUk ? 'Введіть імʼя або email…' : 'Type a name or email…'}
            />
          </div>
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
                <div className="app-partner__name">{isUk ? u.name : u.nameEn}</div>
                <div className="app-partner__sub mono">{u.email}</div>
              </div>
              <span
                className={`app-tag ${
                  u.status === 'BLOCKED' ? 'app-tag--danger' : 'app-tag--accent'
                }`}
              >
                {u.status === 'BLOCKED'
                  ? isUk
                    ? 'Заблокований'
                    : 'Blocked'
                  : isUk
                  ? 'Активний'
                  : 'Active'}
              </span>
              <span className="app-tag">
                {getLevelLabel(u.level, locale)} · {getGoalLabel(u.goal, locale)}
              </span>
              <span className={`app-tag ${u.reports > 0 ? 'app-tag--danger' : ''}`}>
                {u.reports > 0
                  ? isUk
                    ? `${u.reports} скарг`
                    : `${u.reports} reports`
                  : isUk
                  ? 'Без скарг'
                  : 'No reports'}
              </span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
