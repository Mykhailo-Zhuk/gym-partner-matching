import type { Goal, Level } from '../lib/mock';
import { GOAL_LABEL, LEVEL_LABEL } from '../lib/mock';

export interface PartnerView {
  id?: string;
  firstName?: string;
  name?: string;
  avatar: string;
  level: Level;
  goal: Goal;
  schedule: string;
  gymName?: string | null;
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
  action,
}: {
  p: PartnerView;
  action?: React.ReactNode;
}) {
  const displayName = p.firstName ?? p.name?.split(' ')[0] ?? 'Користувач';
  const fullName = p.name ?? displayName;

  return (
    <article className="app-partner">
      <div className="app-partner__top">
        <span className="app-monogram" aria-hidden="true">
          {getInitials(fullName)}
        </span>
        <div>
          <div className="app-partner__name">{displayName}</div>
          <div className="app-partner__sub">
            {LEVEL_LABEL[p.level]} · {GOAL_LABEL[p.goal]}
          </div>
        </div>
      </div>

      <div className="app-partner__meta">
        <div className="app-partner__row">
          <span>Графік</span>
          <span>{p.schedule || 'Не вказано'}</span>
        </div>
        {p.gymName ? (
          <div className="app-partner__row">
            <span>Зал</span>
            <span>{p.gymName}</span>
          </div>
        ) : null}
        <div className="app-partner__row">
          <span>Рейтинг</span>
          <span className="app-partner__rating">
            {p.ratingAverage ?? '—'} ({p.ratingCount})
          </span>
        </div>
      </div>

      {action ? <div className="app-partner__action">{action}</div> : null}
    </article>
  );
}
