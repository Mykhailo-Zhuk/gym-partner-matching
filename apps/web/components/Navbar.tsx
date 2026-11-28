'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '../lib/i18n';
import { IconChevronDown, IconGlobe, IconMenu, IconStar } from './Icons';

export default function Navbar() {
  const path = usePathname() ?? '/';
  const isHome = path === '/';
  const { locale, setLocale } = useI18n();
  const isUk = locale === 'uk';

  const navItems = [
    { href: '/matches', label: isUk ? 'Партнери' : 'Partners' },
    { href: '/pairs', label: isUk ? 'Пари' : 'Pairs' },
    { href: '/chat', label: isUk ? 'Чат' : 'Chat' },
    { href: '/dashboard', label: isUk ? 'Дашборд' : 'Dashboard' },
  ];

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          {isUk ? 'Перейти до змісту' : 'Skip to content'}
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

        <nav className="nav__links" aria-label={isUk ? 'Основна навігація' : 'Primary navigation'}>
          <div className="nav__item">
            <a className="nav__link" href={isHome ? '#features' : '/#features'}>
              {isUk ? 'Можливості' : 'Features'}{' '}
              <IconChevronDown className="chev" />
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">{isUk ? 'Підбір партнера' : 'Partner matching'}</p>
                  <Link href="/matches">
                    {isUk ? 'Каталог партнерів' : 'Partner catalog'}
                    <span>{isUk ? 'Фільтри за ціллю, рівнем і залом' : 'Filter by goal, level, and gym'}</span>
                  </Link>
                  <Link href="/requests">
                    {isUk ? 'Вхідні запити' : 'Incoming requests'}
                    <span>{isUk ? 'Підтвердження запрошень у пару' : 'Accept or decline pair invites'}</span>
                  </Link>
                  <Link href="/onboarding">
                    {isUk ? 'Анкета старту' : 'Onboarding'}
                    <span>{isUk ? '4 кроки для точного збігу' : '4 steps for an accurate match'}</span>
                  </Link>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">{isUk ? 'Спільні тренування' : 'Paired training'}</p>
                  <Link href="/pairs">
                    {isUk ? 'Мої пари' : 'My pairs'}
                    <span>{isUk ? 'Активні напарники та розклад' : 'Active partners and schedule'}</span>
                  </Link>
                  <Link href="/schedule">
                    {isUk ? 'Розклад сесій' : 'Session schedule'}
                    <span>{isUk ? 'Спільні дні та час у залі' : 'Shared training days and times'}</span>
                  </Link>
                  <Link href="/profile">
                    {isUk ? 'Мій профіль' : 'My profile'}
                    <span>{isUk ? 'Налаштування цілі та клубу' : 'Goal and club preferences'}</span>
                  </Link>
                </div>
                <Link className="menu-card span-3 start-10" href="/matches">
                  <div className="panel">
                    <div className="stage stage--fade-br">
                      <div className="at-corner" style={{ ['--ax' as string]: '20px', ['--ay' as string]: '20px' }}>
                        <div className="menu-mini" aria-hidden="true">
                          <div className="menu-mini__head">
                            <span>{isUk ? 'Дмитро Савченко' : 'Dmytro Savchenko'}</span>
                            <span className="menu-mini__tag">
                              <IconStar size={11} /> 4.3
                            </span>
                          </div>
                          <div className="menu-mini__row">
                            <span>{isUk ? 'Ціль' : 'Goal'}</span>
                            <span>{isUk ? 'Сила · Середній' : 'Strength · Intermediate'}</span>
                          </div>
                          <div className="menu-mini__row">
                            <span>{isUk ? 'Клуб' : 'Club'}</span>
                            <span>{isUk ? 'SportLife Поділ' : 'SportLife Podil'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="t-card">{isUk ? '12 профілів у Києві' : '12 profiles in Kyiv'}</span>
                  <span className="t-small muted">{isUk ? 'SportLife Поділ та Либідська' : 'SportLife Podil & Lybidska'}</span>
                </Link>
              </div>
            </div>
          </div>

          {navItems.map((item) => {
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
          <div className="lang-switch" role="group" aria-label={isUk ? 'Мова інтерфейсу' : 'Interface language'}>
            <IconGlobe size={14} className="lang-switch__icon" />
            <button
              type="button"
              className={`lang-switch__btn ${locale === 'en' ? 'is-on' : ''}`}
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-switch__btn ${locale === 'uk' ? 'is-on' : ''}`}
              onClick={() => setLocale('uk')}
              aria-pressed={locale === 'uk'}
            >
              UK
            </button>
          </div>
          <Link className="nav__link" href="/login">
            {isUk ? 'Увійти' : 'Log in'}
          </Link>
          <Link className="btn btn--primary" href="/register">
            {isUk ? 'Реєстрація' : 'Sign up'}
          </Link>
        </div>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label={isUk ? 'Меню' : 'Menu'}
        >
          <IconMenu size={18} />
        </button>
      </div>
    </header>
  );
}
