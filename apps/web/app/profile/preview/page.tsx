import Link from 'next/link';
import { GYMS, GOAL_LABEL, LEVEL_LABEL, ME } from '@/lib/mock';

export default function ProfilePreview() {
  const gym = GYMS.find((g) => g.id === ME.gymId);

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--compact">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>Превʼю профілю</h1>
            <p>Так ваша картка відображається іншим учасникам у каталозі.</p>
          </div>
        </div>

        <article className="app-partner">
          <div className="app-partner__top">
            <span className="app-monogram app-monogram--accent" aria-hidden="true">
              {ME.name.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <div className="app-partner__name">{ME.name}</div>
              <div className="app-partner__sub">
                {LEVEL_LABEL[ME.level]} · {GOAL_LABEL[ME.goal]}
              </div>
            </div>
          </div>

          <div className="app-partner__meta">
            <div className="app-partner__row">
              <span>Графік</span>
              <span>{ME.schedule}</span>
            </div>
            {gym ? (
              <div className="app-partner__row">
                <span>Клуб</span>
                <span>{gym.name}</span>
              </div>
            ) : null}
          </div>

          {ME.bio ? <p>{ME.bio}</p> : null}
        </article>

        <div className="btn-row">
          <Link href="/profile" className="btn btn--secondary">
            Редагувати профіль
          </Link>
        </div>
      </div>
    </main>
  );
}
