'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { ADMIN_LOGIN } from '@/lib/mock';
import { IconShield } from '@/components/Icons';

export default function AdminLogin() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (email !== ADMIN_LOGIN.email || password !== ADMIN_LOGIN.password) {
      setError(
        isUk
          ? `Невірні дані адміністратора (${ADMIN_LOGIN.email} / ${ADMIN_LOGIN.password}).`
          : `Invalid admin credentials (${ADMIN_LOGIN.email} / ${ADMIN_LOGIN.password}).`,
      );
      return;
    }
    localStorage.setItem('gymbros_admin', '1');
    router.push('/admin/users');
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--compact">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Адмін-панель' : 'Admin panel'}</h1>
            <p>
              {isUk
                ? 'Вхід для модерації акаунтів і перевірки скарг.'
                : 'Sign in to moderate accounts and review reports.'}
            </p>
          </div>
        </div>

        <div className="app-panel app-panel--white">
          <form onSubmit={submit} className="stack-4">
            <div className="field">
              <label htmlFor="admin-email">Email</label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder={ADMIN_LOGIN.email}
              />
            </div>

            <div className="field">
              <label htmlFor="admin-password">{isUk ? 'Пароль' : 'Password'}</label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder={isUk ? 'Введіть пароль' : 'Enter password'}
              />
            </div>

            {error ? (
              <p className="app-error" role="alert">
                {error}
              </p>
            ) : null}

            <button className="btn btn--primary" type="submit" style={{ width: '100%' }}>
              <IconShield size={16} />
              {isUk ? 'Увійти' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
