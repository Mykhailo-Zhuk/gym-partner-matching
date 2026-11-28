'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { ADMIN_USERS, getGoalLabel, getLevelLabel } from '@/lib/mock';
import { IconShield, IconUsers } from '@/components/Icons';

export default function AdminUserDetail() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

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
              <h1>{isUk ? 'Користувача не знайдено' : 'User not found'}</h1>
              <p>
                {isUk
                  ? 'Акаунт із таким ідентифікатором відсутній у списку.'
                  : 'No account with that ID exists in the list.'}
              </p>
            </div>
          </div>
          <div className="btn-row">
            <Link href="/admin/users" className="btn btn--secondary">
              {isUk ? 'До списку користувачів' : 'Back to users'}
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
              <h1>{isUk ? 'Доступ лише для адміністраторів' : 'Admin access required'}</h1>
              <p>
                {isUk
                  ? 'Авторизуйтеся для керування статусом користувача.'
                  : 'Sign in to manage user status.'}
              </p>
            </div>
          </div>
          <div className="btn-row">
            <Link href="/admin" className="btn btn--primary">
              <IconShield size={16} />
              {isUk ? 'Увійти' : 'Sign in'}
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
            <h1>{isUk ? found.name : found.nameEn}</h1>
            <p className="mono">{found.email}</p>
          </div>
          <Link href="/admin/users" className="btn btn--secondary">
            <IconUsers size={16} />
            {isUk ? 'Усі користувачі' : 'All users'}
          </Link>
        </div>

        <div className="app-panel app-panel--white">
          <div className="app-choice-row">
            <span className="app-tag">{getLevelLabel(found.level, locale)}</span>
            <span className="app-tag">{getGoalLabel(found.goal, locale)}</span>
            <span className="app-tag">{isUk ? found.gymName : found.gymNameEn}</span>
            <span className={`app-tag ${found.reports > 0 ? 'app-tag--danger' : ''}`}>
              {found.reports > 0
                ? isUk
                  ? `${found.reports} скарг`
                  : `${found.reports} reports`
                : isUk
                ? 'Скарг немає'
                : 'No reports'}
            </span>
            <span className={`app-tag ${blocked ? 'app-tag--danger' : 'app-tag--accent'}`}>
              {blocked ? (isUk ? 'Заблокований' : 'Blocked') : isUk ? 'Активний' : 'Active'}
            </span>
          </div>

          {blocked ? (
            <div className="stack-4">
              <p className="app-error">
                {isUk ? 'Акаунт заблоковано модератором.' : 'Account blocked by moderator.'}
              </p>
              <div className="btn-row">
                <button type="button" className="btn btn--secondary" onClick={toggle}>
                  {isUk ? 'Розблокувати' : 'Unblock'}
                </button>
              </div>
            </div>
          ) : (
            <div className="stack-4">
              <div className="field">
                <label htmlFor="block-reason">
                  {isUk ? 'Причина блокування' : 'Block reason'}
                </label>
                <input
                  id="block-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={isUk ? 'Порушення правил спільноти…' : 'Community guidelines violation…'}
                />
              </div>
              <div className="btn-row">
                <button
                  type="button"
                  className="btn btn--primary app-btn-danger"
                  disabled={!reason.trim()}
                  onClick={toggle}
                >
                  {isUk ? 'Заблокувати акаунт' : 'Block account'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
