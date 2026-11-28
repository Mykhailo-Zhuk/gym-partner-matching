'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useI18n } from '../../lib/i18n';
import { IconLogIn, IconUserPlus } from '../../components/Icons';

const DEMO_ACCOUNTS = [
  { email: 'oleksii@gymbros.dev', password: 'password123', name: 'Олексій', nameEn: 'Oleksii', avatar: 'ОК' },
  { email: 'mariia@gymbros.dev', password: 'password123', name: 'Марія', nameEn: 'Mariia', avatar: 'МШ' },
  { email: 'andrii@gymbros.dev', password: 'password123', name: 'Андрій', nameEn: 'Andrii', avatar: 'АТ' },
];

export default function Login() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    let registered: Array<{ email: string; password: string; name: string; avatar: string }> = [];
    try {
      const raw = localStorage.getItem('gymbros_registered_users');
      if (raw) registered = JSON.parse(raw);
    } catch {
      // Ignore storage errors
    }

    const acc =
      DEMO_ACCOUNTS.find((a) => a.email === normalizedEmail && a.password === password) ??
      registered.find((a) => a.email === normalizedEmail && a.password === password);

    if (!acc) {
      setError(
        isUk
          ? 'Невірний email або пароль. Оберіть тестовий профіль нижче або зареєструйтеся.'
          : 'Invalid email or password. Pick a demo profile below or create a new account.',
      );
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
            <h1>{isUk ? 'Вхід у GymBrosUK' : 'Log in to GymBrosUK'}</h1>
            <p>
              {isUk
                ? 'Увійдіть за email і паролем або оберіть готовий профіль для перевірки.'
                : 'Sign in with your email and password or choose a demo profile below.'}
            </p>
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
              <label htmlFor="login-password">{isUk ? 'Пароль' : 'Password'}</label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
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
              <IconLogIn size={16} />
              {isUk ? 'Увійти' : 'Log in'}
            </button>
          </form>

          <div className="stack-2" style={{ paddingTop: 'var(--s-4)', borderTop: '1px solid var(--line)' }}>
            <p className="t-small muted">{isUk ? 'Швидкий вибір профілю' : 'Quick demo profile'}</p>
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
                  {isUk ? a.name : a.nameEn}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="btn-row">
          <Link href="/register" className="btn btn--secondary">
            <IconUserPlus size={16} />
            {isUk ? 'Створити акаунт' : 'Create account'}
          </Link>
          <Link href="/onboarding" className="btn btn--secondary">
            {isUk ? 'Пройти онбординг' : 'Start onboarding'}
          </Link>
        </div>
      </div>
    </main>
  );
}
