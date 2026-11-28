'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const DEMO_ACCOUNTS = [
  { email: 'oleksii@gymbros.dev', password: 'password123', name: 'Олексій', avatar: 'ОК' },
  { email: 'mariia@gymbros.dev', password: 'password123', name: 'Марія', avatar: 'МШ' },
  { email: 'andrii@gymbros.dev', password: 'password123', name: 'Андрій', avatar: 'АТ' },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const acc = DEMO_ACCOUNTS.find((a) => a.email === email && a.password === password);
    if (!acc) {
      setError('Невірний email або пароль. Оберіть тестовий профіль нижче або перевірте дані.');
      return;
    }
    localStorage.setItem('gymbros_user', JSON.stringify(acc));
    router.push('/matches');
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--compact">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Вхід у GymBrosUK</h1>
            <p>Увійдіть за email і паролем або оберіть готовий профіль для перевірки.</p>
          </div>
        </div>

        <div className="app-panel app-panel--white">
          <form onSubmit={submit} className="stack-4">
            <div className="field">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder="oleksii@gymbros.dev"
              />
            </div>

            <div className="field">
              <label htmlFor="login-password">Пароль</label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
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

          <div className="stack-2" style={{ paddingTop: 'var(--s-4)', borderTop: '1px solid var(--line)' }}>
            <p className="t-small muted">Швидкий вибір профілю</p>
            <div className="app-choice-row">
              {DEMO_ACCOUNTS.map((a) => (
                <button
                  key={a.email}
                  type="button"
                  className={`app-choice ${email === a.email ? 'is-selected' : ''}`}
                  onClick={() => {
                    setEmail(a.email);
                    setPassword(a.password);
                    setError(null);
                  }}
                >
                  {a.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="btn-row">
          <Link href="/onboarding" className="btn btn--secondary">
            Пройти онбординг
          </Link>
        </div>
      </div>
    </main>
  );
}
