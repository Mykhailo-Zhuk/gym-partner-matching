'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/matches', label: 'Партнери' },
  { href: '/pairs', label: 'Пари' },
  { href: '/chat', label: 'Чат' },
  { href: '/dashboard', label: 'Дашборд' },
];

export default function Navbar() {
  const path = usePathname() ?? '/';
  const isHome = path === '/';

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Перейти до змісту
        </a>
        {isHome ? (
          <a className="nav__logo" href="#top">
            <span className="mark mark--initial" aria-hidden="true">
              G
            </span>
            GymBrosUK
          </a>
        ) : (
          <Link className="nav__logo" href="/">
            <span className="mark mark--initial" aria-hidden="true">
              G
            </span>
            GymBrosUK
          </Link>
        )}

        <nav className="nav__links" aria-label="Основна навігація">
          <div className="nav__item">
            <a className="nav__link" href={isHome ? '#features' : '/#features'}>
              Можливості{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Підбір партнера</p>
                  <Link href="/matches">
                    Каталог партнерів
                    <span>Фільтри за ціллю, рівнем і залом</span>
                  </Link>
                  <Link href="/requests">
                    Вхідні запити
                    <span>Підтвердження запрошень у пару</span>
                  </Link>
                  <Link href="/onboarding">
                    Анкета старту
                    <span>4 кроки для точного збігу</span>
                  </Link>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Спільні тренування</p>
                  <Link href="/pairs">
                    Мої пари
                    <span>Активні напарники та розклад</span>
                  </Link>
                  <Link href="/schedule">
                    Розклад сесій
                    <span>Спільні дні та час у залі</span>
                  </Link>
                  <Link href="/profile">
                    Мій профіль
                    <span>Налаштування цілі та клубу</span>
                  </Link>
                </div>
                <Link className="menu-card span-3 start-10" href="/matches">
                  <div className="panel">
                    <div className="stage stage--fade-br">
                      <div className="at-corner" style={{ ['--ax' as string]: '20px', ['--ay' as string]: '20px' }}>
                        <div className="menu-mini" aria-hidden="true">
                          <div className="menu-mini__head">
                            <span>Дмитро Савченко</span>
                            <span className="menu-mini__tag">4.3</span>
                          </div>
                          <div className="menu-mini__row">
                            <span>Ціль</span>
                            <span>Сила · Середній</span>
                          </div>
                          <div className="menu-mini__row">
                            <span>Клуб</span>
                            <span>SportLife Поділ</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="t-card">12 профілів у Києві</span>
                  <span className="t-small muted">SportLife Поділ та Либідська</span>
                </Link>
              </div>
            </div>
          </div>

          {NAV_ITEMS.map((item) => {
            const active = !isHome && path.startsWith(item.href);
            return (
              <div className="nav__item" key={item.href}>
                <Link
                  className="nav__link"
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="nav__actions">
          <Link className="nav__link" href="/login">
            Увійти
          </Link>
          <Link className="btn btn--primary" href="/onboarding">
            Почати онбординг
          </Link>
        </div>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label="Меню"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
