'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { GYMS, ME, getGoalLabel, getLevelLabel } from '@/lib/mock';
import { IconCalendar, IconMapPin, IconUser } from '@/components/Icons';

export default function ProfilePreview() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';
  const gym = GYMS.find((g) => g.id === ME.gymId);
  const name = isUk ? ME.name : ME.nameEn;

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--compact">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{isUk ? 'Превʼю профілю' : 'Profile preview'}</h1>
            <p>
              {isUk
                ? 'Так ваша картка відображається іншим учасникам у каталозі.'
                : 'This is how your card appears to other members in the catalog.'}
            </p>
          </div>
        </div>

        <article className="app-partner">
          <div className="app-partner__top">
            <span className="app-monogram app-monogram--accent" aria-hidden="true">
              {name.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <div className="app-partner__name">{name}</div>
              <div className="app-partner__sub">
                {getLevelLabel(ME.level, locale)} · {getGoalLabel(ME.goal, locale)}
              </div>
            </div>
          </div>

          <div className="app-partner__meta">
            <div className="app-partner__row">
              <span className="app-meta-label">
                <IconCalendar size={14} />
                {isUk ? 'Графік' : 'Schedule'}
              </span>
              <span>{isUk ? ME.schedule : ME.scheduleEn}</span>
            </div>
            {gym ? (
              <div className="app-partner__row">
                <span className="app-meta-label">
                  <IconMapPin size={14} />
                  {isUk ? 'Клуб' : 'Gym'}
                </span>
                <span>{isUk ? gym.name : gym.nameEn}</span>
              </div>
            ) : null}
          </div>

          {ME.bio ? <p>{isUk ? ME.bio : ME.bioEn}</p> : null}
        </article>

        <div className="btn-row">
          <Link href="/profile" className="btn btn--secondary">
            <IconUser size={16} />
            {isUk ? 'Редагувати профіль' : 'Edit profile'}
          </Link>
        </div>
      </div>
    </main>
  );
}
