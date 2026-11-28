'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useI18n } from '../../lib/i18n';
import { GYMS, ME } from '../../lib/mock';
import { IconArrowRight, IconLogIn, IconUserPlus } from '../../components/Icons';

export default function Register() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState(isUk ? 'Київ' : 'Kyiv');
  const [gymId, setGymId] = useState(GYMS[0].id);
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
      setError(isUk ? 'Введіть ваше імʼя.' : 'Please enter your name.');
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError(isUk ? 'Введіть коректний email.' : 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError(
        isUk
          ? 'Пароль має містити щонайменше 6 символів.'
          : 'Password must be at least 6 characters.',
      );
      return;
    }

    const initials = trimmedName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0] ?? '')
      .join('')
      .toUpperCase();

    const userRecord = {
      email: trimmedEmail,
      password,
      name: trimmedName,
      avatar: initials || 'GB',
      city: city.trim() || (isUk ? 'Київ' : 'Kyiv'),
      gymId,
    };

    try {
      localStorage.setItem('gymbros_user', JSON.stringify(userRecord));
      const existingProfile = localStorage.getItem('gymbros_profile');
      const baseProfile = existingProfile ? JSON.parse(existingProfile) : ME;
      localStorage.setItem(
        'gymbros_profile',
        JSON.stringify({
          ...baseProfile,
          name: trimmedName,
          avatar: initials || 'GB',
          gymId,
        }),
      );
      const rawAccounts = localStorage.getItem('gymbros_registered_users');
      const accounts = rawAccounts ? (JSON.parse(rawAccounts) as Array<typeof userRecord>) : [];
      const filtered = accounts.filter((a) => a.email !== trimmedEmail);
      localStorage.setItem('gymbros_registered_users', JSON.stringify([...filtered, userRecord]));
    } catch {
      // Ignore storage errors
    }

    router.push('/onboarding');
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--compact">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Реєстрація в GymBrosUK' : 'Create your GymBrosUK account'}</h1>
            <p>
              {isUk
                ? 'Створіть профіль, оберіть клуб і перейдіть до 4-крокової анкети підбору партнера.'
                : 'Set up your account, pick your gym, and continue to the 4-step partner onboarding.'}
            </p>
          </div>
        </div>

        <div className="app-panel app-panel--white">
          <form onSubmit={submit} className="stack-4">
            <div className="field">
              <label htmlFor="reg-name">{isUk ? 'Імʼя' : 'Full name'}</label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError(null);
                }}
                placeholder={isUk ? 'Тарас Шевченко' : 'Taras Shevchenko'}
              />
            </div>

            <div className="field">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder="taras@gymbros.dev"
              />
            </div>

            <div className="field">
              <label htmlFor="reg-password">{isUk ? 'Пароль' : 'Password'}</label>
              <input
                id="reg-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder={isUk ? 'Мінімум 6 символів' : 'At least 6 characters'}
              />
            </div>

            <div className="app-form-grid">
              <div className="field">
                <label htmlFor="reg-city">{isUk ? 'Місто' : 'City'}</label>
                <select id="reg-city" value={city} onChange={(e) => setCity(e.target.value)}>
                  <option value={isUk ? 'Київ' : 'Kyiv'}>{isUk ? 'Київ' : 'Kyiv'}</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="reg-gym">{isUk ? 'Клуб' : 'Gym'}</label>
                <select id="reg-gym" value={gymId} onChange={(e) => setGymId(e.target.value)}>
                  {GYMS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {isUk ? g.name : g.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error ? (
              <p className="app-error" role="alert">
                {error}
              </p>
            ) : null}

            <button className="btn btn--primary" type="submit" style={{ width: '100%' }}>
              <IconUserPlus size={16} />
              {isUk ? 'Зареєструватися і перейти до анкети' : 'Sign up & start onboarding'}
              <IconArrowRight size={14} />
            </button>
          </form>
        </div>

        <div className="btn-row">
          <Link href="/login" className="btn btn--secondary">
            <IconLogIn size={16} />
            {isUk ? 'Вже є акаунт? Увійти' : 'Already have an account? Log in'}
          </Link>
        </div>
      </div>
    </main>
  );
}
