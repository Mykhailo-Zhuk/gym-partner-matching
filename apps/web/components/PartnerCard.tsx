'use client';

import { useI18n } from '../lib/i18n';
import { getGoalLabel, getLevelLabel, type Goal, type Level } from '../lib/mock';
import { IconCalendar, IconMapPin, IconStar } from './Icons';

export interface PartnerView {
  id?: string;
  firstName?: string;
  firstNameEn?: string;
  name?: string;
  nameEn?: string;
  avatar: string;
  level: Level;
  goal: Goal;
  schedule: string;
  scheduleEn?: string;
  gymName?: string | null;
  gymNameEn?: string | null;
  ratingAverage: number | null;
  ratingCount: number;
}

function getInitials(label: string): string {
  const parts = label.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return label.slice(0, 2).toUpperCase();
}

export default function PartnerCard({
  p,
  statusBadge,
  action,
}: {
  p: PartnerView;
  statusBadge?: { label: string; tone?: 'default' | 'accent' };
  action?: React.ReactNode;
}) {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const displayName = isUk
    ? p.firstName ?? p.name?.split(' ')[0] ?? 'Користувач'
    : p.firstNameEn ?? p.nameEn?.split(' ')[0] ?? p.firstName ?? p.name?.split(' ')[0] ?? 'User';
  const fullName = isUk ? p.name ?? displayName : p.nameEn ?? p.name ?? displayName;
  const schedule = isUk ? p.schedule : p.scheduleEn ?? p.schedule;
  const gymName = isUk ? p.gymName : p.gymNameEn ?? p.gymName;

  return (
    <article className="app-partner">
      <div className="app-partner__top">
        <span className="app-monogram" aria-hidden="true">
          {getInitials(fullName)}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="app-partner__name">{displayName}</div>
          <div className="app-partner__sub">
            {getLevelLabel(p.level, locale)} · {getGoalLabel(p.goal, locale)}
          </div>
        </div>
        {statusBadge ? (
          <span className={`app-tag ${statusBadge.tone === 'accent' ? 'app-tag--accent' : ''}`}>
            {statusBadge.label}
          </span>
        ) : null}
      </div>

      <div className="app-partner__meta">
        <div className="app-partner__row">
          <span className="app-meta-label">
            <IconCalendar size={14} />
            {isUk ? 'Графік' : 'Schedule'}
          </span>
          <span>{schedule || (isUk ? 'Не вказано' : 'Not specified')}</span>
        </div>
        {gymName ? (
          <div className="app-partner__row">
            <span className="app-meta-label">
              <IconMapPin size={14} />
              {isUk ? 'Зал' : 'Gym'}
            </span>
            <span>{gymName}</span>
          </div>
        ) : null}
        <div className="app-partner__row">
          <span className="app-meta-label">
            <IconStar size={14} />
            {isUk ? 'Рейтинг' : 'Rating'}
          </span>
          <span className="app-partner__rating">
            {p.ratingAverage ?? '—'} ({p.ratingCount})
          </span>
        </div>
      </div>

      {action ? <div className="app-partner__action">{action}</div> : null}
    </article>
  );
}
