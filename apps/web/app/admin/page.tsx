'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ADMIN_LOGIN } from '@/lib/mock';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (email !== ADMIN_LOGIN.email || password !== ADMIN_LOGIN.password) {
      setError(`Невірні дані адміністратора (${ADMIN_LOGIN.email} / ${ADMIN_LOGIN.password}).`);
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
            <h1>Адмін-панель</h1>
            <p>Вхід для модерації акаунтів і перевірки скарг.</p>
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
              <label htmlFor="admin-password">Пароль</label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder="Введіть пароль"
              />
            </div>

            {error ? (
              <p className="app-error" role="alert">
                {error}
              </p>
            ) : null}

            <button className="btn btn--primary" type="submit" style={{ width: '100%' }}>
              Увійти
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
