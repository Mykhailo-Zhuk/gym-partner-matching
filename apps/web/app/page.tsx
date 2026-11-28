'use client';

import Link from 'next/link';
import { useI18n } from '../lib/i18n';
import {
  CONVERSATIONS,
  MY_PAIRS,
  PARTNERS,
  REQUESTS_INBOX,
  SCHEDULE,
  getGoalLabel,
  getGymName,
  getLevelLabel,
} from '../lib/mock';
import { IconCheck, IconSearch, IconSend, IconStar } from '../components/Icons';

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function Home() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

  const previewPartners = PARTNERS.slice(0, 9);
  const pairedIds = new Set(MY_PAIRS.map((m) => m.partnerId));
  const conv1 = CONVERSATIONS[0];
  const conv2 = CONVERSATIONS[1];

  return (
    <>
      <main id="top">
        {/* Screen 1: Hero Triptych (dealt: triptych) */}
        <section className="hero hero--triptych" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="span-3">
                <h1 id="hero-h">
                  {isUk ? 'Пошук партнера у спортзал' : 'Find your gym training partner'}
                </h1>
                <p className="hero__lead">
                  {isUk
                    ? 'Підбір напарника для тренувань за ціллю, рівнем і розкладом у 2 клубах SportLife у Києві. 12 активних профілів у каталозі.'
                    : 'Match with a workout partner by goal, level, and schedule across 2 SportLife clubs in Kyiv. 12 active profiles in the catalog.'}
                </p>
              </div>

              <div
                className="ly-collage span-6 start-4"
                role="img"
                aria-label={
                  isUk
                    ? 'Колаж карток підбору напарників, розкладу спільних тренувань і фотографій тренажерного залу GymBrosUK'
                    : 'Collage of GymBrosUK partner matching cards, shared workout schedule, and gym photography'
                }
              >
                {/* Set 1: Deadlift photograph + live match list + goal filter card */}
                <div className="ly-collage__set is-on">
                  <div className="ly-piece" style={{ left: '40%', top: '38%', width: '56%', height: '58%' }}>
                    <img
                      src="/assets/img/photo-f116285194.webp"
                      srcSet="/assets/img/photo-f116285194-500.webp 500w, /assets/img/photo-f116285194-960.webp 960w, /assets/img/photo-f116285194.webp 1280w"
                      sizes="(max-width: 1023px) 60vw, 28vw"
                      width={1280}
                      height={853}
                      alt=""
                      fetchPriority="high"
                      data-source="stand-in"
                      data-subject="Barbell deadlift in the gym"
                      style={{ objectPosition: '50% 55%' }}
                    />
                  </div>
                  <div className="ly-piece pc-list" style={{ left: '4%', top: '6%', width: '50%' }}>
                    <h4>{isUk ? 'Підбір у Києві' : 'Matches in Kyiv'}</h4>
                    {[PARTNERS[1], PARTNERS[0], PARTNERS[2], PARTNERS[3], PARTNERS[4]].map((p, i) => (
                      <div className={`it ${i === 0 ? 'is-match' : ''}`} key={p.id}>
                        <b>{isUk ? p.name : p.nameEn}</b>
                        <span>{p.ratingAverage?.toFixed(1) ?? '—'}</span>
                        <small>
                          {getGoalLabel(p.goal, locale)} ·{' '}
                          {i === 0 ? getGymName(p.gymId, locale) : isUk ? p.schedule : p.scheduleEn}
                        </small>
                      </div>
                    ))}
                  </div>
                  <div className="ly-piece pc-filter" style={{ left: '51%', top: '10%', width: '45%' }}>
                    <span className="lbl">
                      {isUk ? 'Фільтр пари · Київ' : 'Partner filter · Kyiv'}
                    </span>
                    <div className="field-row">
                      <span>{isUk ? 'Ціль: Сила' : 'Goal: Strength'}</span>
                      <i>18:00+</i>
                    </div>
                    <div className="row">
                      <span>{isUk ? 'Тільки SportLife Поділ' : 'SportLife Podil only'}</span>
                      <span className="tg" />
                    </div>
                  </div>
                </div>

                {/* Set 2: Dumbbell grip photo + dark chat card + tonnage metric */}
                <div className="ly-collage__set" aria-hidden="true">
                  <div
                    className="ly-piece pc-poster"
                    style={{ left: '4%', top: '6%', width: '54%', height: '78%' }}
                  >
                    <img
                      src="/assets/img/photo-f116285193.webp"
                      srcSet="/assets/img/photo-f116285193-500.webp 500w, /assets/img/photo-f116285193-960.webp 960w, /assets/img/photo-f116285193.webp 1280w"
                      sizes="(max-width: 1023px) 55vw, 26vw"
                      width={1280}
                      height={1910}
                      alt=""
                      loading="eager"
                      decoding="async"
                      data-source="stand-in"
                      data-subject="Dumbbell grip during strength training"
                      style={{ objectPosition: '32% 62%' }}
                    />
                    <div>
                      <strong>
                        {isUk
                          ? 'Спільна пара на вівторок і четвер'
                          : 'Paired sessions Tue & Thu'}
                      </strong>
                      <small>
                        {isUk ? 'SportLife Поділ · вечір 19:00' : 'SportLife Podil · evening 19:00'}
                      </small>
                    </div>
                  </div>
                  <div
                    className="ly-piece pc-chat-dark"
                    style={{ left: '54%', top: '38%', width: '42%', height: '58%' }}
                  >
                    <strong>{isUk ? 'Чат · Дмитро' : 'Chat · Dmytro'}</strong>
                    <div className="msg">
                      {isUk ? conv1.messages[0].body : conv1.messages[0].bodyEn}
                    </div>
                    <div className="msg msg--me">
                      {isUk ? conv1.messages[2].body : conv1.messages[2].bodyEn}
                    </div>
                  </div>
                  <div className="ly-piece pc-metric" style={{ left: '42%', top: '10%', width: '42%' }}>
                    <span>{isUk ? 'Тоннаж тижня' : 'Weekly tonnage'}</span>
                    <strong>{isUk ? '12 450 кг' : '12,450 kg'}</strong>
                    <span>{isUk ? '6 тижнів поспіль у парі' : '6 weeks streak paired'}</span>
                  </div>
                </div>

                {/* Set 3: Olympic barbell photo + schedule card + pair metric */}
                <div className="ly-collage__set" aria-hidden="true">
                  <div className="ly-piece" style={{ left: '4%', top: '6%', width: '62%', height: '48%' }}>
                    <img
                      src="/assets/img/photo-f19387212.webp"
                      srcSet="/assets/img/photo-f19387212-500.webp 500w, /assets/img/photo-f19387212-960.webp 960w, /assets/img/photo-f19387212.webp 1280w"
                      sizes="(max-width: 1023px) 62vw, 30vw"
                      width={1280}
                      height={696}
                      alt=""
                      loading="eager"
                      decoding="async"
                      data-source="stand-in"
                      data-subject="Olympic barbell on rubber platform"
                      style={{ objectPosition: '50% 50%' }}
                    />
                  </div>
                  <div className="ly-piece pc-metric" style={{ left: '6%', top: '58%', width: '44%' }}>
                    <span>{isUk ? 'Активні пари' : 'Active pairs'}</span>
                    <strong>{isUk ? '3 партнери' : '3 partners'}</strong>
                    <span>{isUk ? 'Поділ та Либідська' : 'Podil & Lybidska'}</span>
                  </div>
                  <div
                    className="ly-piece pc-sched"
                    style={{ left: '54%', top: '48%', width: '42%', height: '48%' }}
                  >
                    <b>{isUk ? 'Розклад тижня' : 'Weekly schedule'}</b>
                    {SCHEDULE.map((s) => (
                      <div className="ln" key={s.id}>
                        <span>
                          {(isUk ? s.partnerName : s.partnerNameEn).split(' ')[0]} ·{' '}
                          {isUk ? s.day : s.dayEn}
                        </span>
                        <em>{s.time}</em>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="span-3 start-10 hero__cta">
                <Link className="btn btn--primary" href="/register">
                  {isUk ? 'Зареєструватися' : 'Create account'}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Screen 2: App Frame — Partner directory alongside active pair conversation */}
        <section className="section" id="app" aria-labelledby="app-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5">
                <h2 id="app-h">
                  {isUk
                    ? 'Каталог партнерів і діалог пари в одному вікні'
                    : 'Partner catalog & pair chat in one window'}
                </h2>
              </div>
              <div className="span-6 start-7 stack-4">
                <p>
                  {isUk
                    ? 'Порівнюйте кандидатів за ціллю, досвідом і клубом, відкривайте діалог з обраним напарником та узгоджуйте програму на тиждень.'
                    : 'Compare candidates by goal, level, and gym, open direct chat with your active partner, and coordinate your weekly sessions.'}
                </p>
                <p>
                  <Link className="link" href="/matches">
                    {isUk ? 'Відкрити каталог партнерів' : 'Open partner catalog'}
                  </Link>
                </p>
              </div>
            </div>

            <div
              className="ui app fill"
              role="img"
              aria-label={
                isUk
                  ? 'Інтерфейс GymBrosUK: список партнерів за ціллю та активний чат із Дмитром Савченком'
                  : 'GymBrosUK interface: partner catalog with status badges and active chat with Dmytro Savchenko'
              }
              data-ui-pause-host=""
            >
              <div className="app__pane app__pane--list">
                <div
                  className="ui ui-panel ui-win"
                  data-ui="window"
                  data-open={isUk ? 'Вільний' : 'Available'}
                  data-work={isUk ? 'Запит' : 'Requested'}
                  data-done={isUk ? 'У парі' : 'Paired'}
                >
                  <div className="ui-win__bar">
                    <span className="ui-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ui-win__crumb">
                      GymBrosUK <i>/</i> <b>{isUk ? 'Партнери' : 'Partners'}</b>
                    </span>
                    <span className="ui-spacer" />
                    <span className="ui-win__search" aria-hidden="true">
                      <IconSearch size={14} className="ui-icon" />
                      <span className="ui-win__ph">{isUk ? 'Пошук' : 'Search'}</span>
                      <span className="ui-kbd">/</span>
                    </span>
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav is-on">
                        {isUk ? 'Усі' : 'All'}
                        <em>12</em>
                      </span>
                      <span className="ui-win__nav">
                        {isUk ? 'Запити' : 'Requests'}
                        <em>3</em>
                      </span>
                      <span className="ui-win__nav">
                        {isUk ? 'Пари' : 'Pairs'}
                        <em>3</em>
                      </span>
                      <span className="ui-win__nav">{isUk ? 'Чат' : 'Chat'}</span>
                      <span className="ui-win__label">{isUk ? 'Клуби' : 'Gyms'}</span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>
                        {isUk ? 'Поділ' : 'Podil'}
                      </span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>
                        {isUk ? 'Либідська' : 'Lybidska'}
                      </span>
                    </nav>
                    <div className="ui-win__main">
                      <div className="ui-win__cols" aria-hidden="true">
                        <span>{isUk ? 'Партнер' : 'Partner'}</span>
                        <span>{isUk ? 'Ціль і зал' : 'Goal & gym'}</span>
                        <span>{isUk ? 'Статус' : 'Status'}</span>
                        <span>{isUk ? 'Рейтинг' : 'Rating'}</span>
                      </div>
                      <ul className="ui-win__rows">
                        {previewPartners.map((p, idx) => {
                          const tone = String((idx % 5) + 1);
                          const isPaired = pairedIds.has(p.id);
                          const isRequested = p.id === 'p1';
                          const statusClass = isPaired
                            ? 'ui-win__st is-done'
                            : isRequested
                            ? 'ui-win__st is-you'
                            : 'ui-win__st';
                          const statusText = isPaired
                            ? isUk
                              ? 'У парі'
                              : 'Paired'
                            : isRequested
                            ? isUk
                              ? 'Запит'
                              : 'Requested'
                            : isUk
                            ? 'Вільний'
                            : 'Available';
                          const displayName = isUk ? p.name : p.nameEn;
                          return (
                            <li className="ui-win__row" data-row="" key={p.id}>
                              <span className="ui-avatar" data-tone={tone}>
                                {initialsOf(displayName)}
                              </span>
                              <span className="ui-win__who">{displayName}</span>
                              <span className="ui-win__sub">
                                {getGoalLabel(p.goal, locale)} · {getLevelLabel(p.level, locale)} ·{' '}
                                {getGymName(p.gymId, locale)}
                              </span>
                              <span className={statusClass} data-st="">
                                {statusText}
                              </span>
                              <span className="ui-win__age">
                                <IconStar size={11} /> {p.ratingAverage ?? '—'}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="app__pane app__pane--open" data-ui-loop="">
                <div className="ui ui-panel ui-chat" data-ui="chat">
                  <div className="ui-head">
                    <span className="ui-avatar" data-tone="3" aria-hidden="true">
                      {initialsOf(isUk ? conv1.partnerName : conv1.partnerNameEn)}
                    </span>
                    <div className="ui-title">{isUk ? conv1.partnerName : conv1.partnerNameEn}</div>
                    <span className="ui-chat__online">
                      {isUk
                        ? `Активна пара · ${getGymName(conv1.gymId, locale)}`
                        : `Active pair · ${getGymName(conv1.gymId, locale)}`}
                    </span>
                    <span className="ui-spacer" />
                  </div>
                  <div className="ui-chat__body">
                    <div className="ui-chat__day">
                      {isUk ? 'Сьогодні, 12:10' : 'Today, 12:10'}
                    </div>
                    <div className="ui-msg ui-msg--me" data-chat-q="">
                      <span className="ui-msg__text">
                        {isUk ? conv1.messages[0].body : conv1.messages[0].bodyEn}
                      </span>
                    </div>
                    <div className="ui-msg ui-msg--bot" data-chat-a="">
                      <span className="ui-avatar ui-msg__av" data-tone="3" aria-hidden="true">
                        {initialsOf(isUk ? conv1.partnerName : conv1.partnerNameEn)}
                      </span>
                      <span className="ui-msg__col">
                        <span className="ui-chat__typing" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="ui-chat__answer">
                          {isUk ? conv1.messages[1].body : conv1.messages[1].bodyEn}
                        </span>
                        <span className="ui-chat__srcs">
                          <span className="ui-chat__src">{getGymName(conv1.gymId, locale)}</span>
                          <span className="ui-chat__src">
                            {isUk ? 'Понеділок · 19:00' : 'Monday · 19:00'}
                          </span>
                        </span>
                      </span>
                    </div>
                    <div className="ui-msg ui-msg--me">
                      <span className="ui-msg__text">
                        {isUk ? conv1.messages[2].body : conv1.messages[2].bodyEn}
                      </span>
                    </div>
                    <div className="ui-msg ui-msg--bot">
                      <span className="ui-avatar ui-msg__av" data-tone="3" aria-hidden="true">
                        {initialsOf(isUk ? conv1.partnerName : conv1.partnerNameEn)}
                      </span>
                      <span className="ui-msg__col">
                        <span className="ui-chat__answer">
                          {isUk ? conv1.messages[3].body : conv1.messages[3].bodyEn}
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="ui-chat__input">
                    <span className="ui-chat__ph">
                      {isUk ? 'Напишіть повідомлення…' : 'Write a message…'}
                    </span>
                    <span className="ui-chat__send" aria-hidden="true">
                      <IconSend size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Screen 3: Features 2x2 on surface-pairs rhythm (g2 = 2 screens) */}
        <section className="section g2 ground-surface" id="features" aria-labelledby="features-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="features-h">
                  {isUk ? 'Чотири інструменти для пари. ' : 'Four tools for your training pair. '}
                  <span className="muted">
                    {isUk
                      ? 'Пошук, запити, чат і спільний тоннаж.'
                      : 'Search, requests, chat, and shared tonnage.'}
                  </span>
                </h2>
              </div>
              <div className="grid">
                <article className="card card--row card--open span-6">
                  <h3>
                    {isUk ? 'Фільтруйте партнерів за ціллю' : 'Filter partners by goal'}
                  </h3>
                  <p>
                    {isUk
                      ? 'Оберіть набір маси, силу чи схуднення, рівень досвіду та свій клуб SportLife у Києві.'
                      : 'Choose muscle gain, strength, or fat loss, experience level, and your SportLife club in Kyiv.'}
                  </p>
                  <Link className="link card__link" href="/matches">
                    {isUk ? 'Перейти до каталогу' : 'Open catalog'}
                  </Link>
                  <div
                    className="panel"
                    data-fx="grain-gradient"
                    data-fx-seed="14"
                    data-fx-params='{"drift":0,"grainMotion":0}'
                  >
                    <div className="stage stage--fade-b">
                      <div
                        className="at-rise fit"
                        style={{
                          ['--fit-max' as string]: '400px',
                          ['--ax' as string]: 'max(24px, 50% - 200px)',
                          ['--ay' as string]: '36px',
                          ['--ay-sm' as string]: '16px',
                        }}
                        data-ui-loop=""
                      >
                        <div className="ui ui-panel ui-checks" data-ui="checklist">
                          <div className="ui-checks__head">
                            <div className="ui-title">
                              {isUk ? 'Критерії підбору' : 'Matching filters'}
                            </div>
                            <span className="ui-spacer" />
                            <div className="ui-meta" data-checks-count="">
                              {isUk ? '4 з 5' : '4 of 5'}
                            </div>
                          </div>
                          <div className="ui-checks__bar">
                            <i data-checks-bar="" style={{ ['--k' as string]: '0.8' }} />
                          </div>
                          <ul className="ui-checks__list">
                            {[
                              {
                                done: true,
                                label: isUk ? 'Ціль: Сила' : 'Goal: Strength',
                              },
                              {
                                done: true,
                                label: isUk ? 'Рівень: Середній' : 'Level: Intermediate',
                              },
                              {
                                done: true,
                                label: isUk ? 'Зал: SportLife Поділ' : 'Gym: SportLife Podil',
                              },
                              {
                                done: true,
                                label: isUk ? 'Графік: вечір після 18:00' : 'Schedule: evening after 18:00',
                              },
                              {
                                done: false,
                                label: isUk ? 'Запросити в пару' : 'Invite to pair',
                              },
                            ].map((item) => (
                              <li
                                className={`ui-check ${item.done ? 'is-done' : ''}`}
                                key={item.label}
                              >
                                <span className="ui-check__box">
                                  <IconCheck size={12} />
                                </span>
                                <span className="ui-check__label">{item.label}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article className="card card--row card--open span-6">
                  <h3>
                    {isUk ? 'Підтверджуйте вхідні запити' : 'Confirm incoming requests'}
                  </h3>
                  <p>
                    {isUk
                      ? 'Переглядайте рівень, ціль і клуб кожного кандидата перед тим як підтвердити спільну пару.'
                      : 'Review each candidate’s level, goal, and gym before accepting a training pair.'}
                  </p>
                  <Link className="link card__link" href="/requests">
                    {isUk ? 'Відкрити запити' : 'Open requests'}
                  </Link>
                  <div
                    className="panel"
                    data-fx="grain-gradient"
                    data-fx-seed="29"
                    data-fx-params='{"drift":0,"grainMotion":0}'
                  >
                    <div className="stage stage--fade-b">
                      <div
                        className="at-rise fit"
                        style={{
                          ['--fit-max' as string]: '400px',
                          ['--ax' as string]: 'max(24px, 50% - 200px)',
                          ['--ay' as string]: '36px',
                          ['--ay-sm' as string]: '16px',
                        }}
                      >
                        <div className="ui ui-notify" data-ui="notify">
                          <ul className="ui-notify__list" data-notify-list="">
                            {REQUESTS_INBOX.map((r, i) => {
                              const name = isUk ? r.fromName : r.fromNameEn;
                              return (
                                <li className="ui-note" key={r.id}>
                                  <span
                                    className="ui-avatar ui-note__av"
                                    data-tone={i === 0 ? '1' : i === 1 ? '4' : '2'}
                                    aria-hidden="true"
                                  >
                                    {initialsOf(name)}
                                  </span>
                                  <span className="ui-note__text">
                                    <span className="ui-note__title">
                                      {name}
                                      <time>{isUk ? r.at : r.atEn}</time>
                                    </span>
                                    <span className="ui-note__body">
                                      {getLevelLabel(r.level, locale)} · {getGoalLabel(r.goal, locale)} ·{' '}
                                      {isUk ? r.gymName : r.gymNameEn}
                                    </span>
                                  </span>
                                  {i === 0 ? (
                                    <span className="ui-btn ui-btn--sm ui-note__btn">
                                      {isUk ? 'Прийняти' : 'Accept'}
                                    </span>
                                  ) : null}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>

            <div className="grid">
              <article className="card card--row card--open span-6">
                <h3>
                  {isUk ? 'Узгоджуйте час у чаті пари' : 'Coordinate sessions in pair chat'}
                </h3>
                <p>
                  {isUk
                    ? 'Плануйте день, робочі ваги та страхування в окремій бесіді без сторонніх месенджерів.'
                    : 'Plan training days, working weights, and spotting in a dedicated chat without external messengers.'}
                </p>
                <Link className="link card__link" href="/chat">
                  {isUk ? 'Перейти до чату' : 'Open chat'}
                </Link>
                <div
                  className="panel"
                  data-fx="grain-gradient"
                  data-fx-seed="41"
                  data-fx-params='{"drift":0,"grainMotion":0}'
                >
                  <div className="stage stage--fade-b">
                    <div
                      className="at-rise fit to-edge"
                      style={{
                        ['--fit-max' as string]: '400px',
                        ['--ax' as string]: 'max(24px, 50% - 200px)',
                        ['--ay' as string]: '36px',
                        ['--ay-sm' as string]: '16px',
                      }}
                    >
                      <div className="ui ui-panel ui-chat" data-ui="chat">
                        <div className="ui-head">
                          <span className="ui-avatar" data-tone="5" aria-hidden="true">
                            {initialsOf(isUk ? conv2.partnerName : conv2.partnerNameEn)}
                          </span>
                          <div className="ui-title">
                            {isUk ? conv2.partnerName : conv2.partnerNameEn}
                          </div>
                          <span className="ui-chat__online">
                            {isUk
                              ? `Активна пара · ${getGymName(conv2.gymId, locale)}`
                              : `Active pair · ${getGymName(conv2.gymId, locale)}`}
                          </span>
                          <span className="ui-spacer" />
                        </div>
                        <div className="ui-chat__body">
                          <div className="ui-chat__day">
                            {isUk ? 'Середа · 18:00' : 'Wednesday · 18:00'}
                          </div>
                          <div className="ui-msg ui-msg--me" data-chat-q="">
                            <span className="ui-msg__text">
                              {isUk ? conv2.messages[0].body : conv2.messages[0].bodyEn}
                            </span>
                          </div>
                          <div className="ui-msg ui-msg--bot" data-chat-a="">
                            <span className="ui-avatar ui-msg__av" data-tone="5" aria-hidden="true">
                              {initialsOf(isUk ? conv2.partnerName : conv2.partnerNameEn)}
                            </span>
                            <span className="ui-msg__col">
                              <span className="ui-chat__answer">
                                {isUk ? conv2.messages[1].body : conv2.messages[1].bodyEn}
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="ui-chat__input">
                          <span className="ui-chat__ph">
                            {isUk ? 'Напишіть повідомлення…' : 'Write a message…'}
                          </span>
                          <span className="ui-chat__send" aria-hidden="true">
                            <IconSend size={14} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              <article className="card card--row card--open span-6">
                <h3>{isUk ? 'Відстежуйте тоннаж і серії' : 'Track tonnage and streaks'}</h3>
                <p>
                  {isUk
                    ? 'Спільний дашборд зберігає підходи, сумарну вагу тижня, серію тижнів поспіль і відкриті бейджі.'
                    : 'The shared dashboard tracks sets, weekly total weight, consecutive weeks, and earned badges.'}
                </p>
                <Link className="link card__link" href="/dashboard">
                  {isUk ? 'Відкрити дашборд' : 'Open dashboard'}
                </Link>
                <div
                  className="panel"
                  data-fx="grain-gradient"
                  data-fx-seed="58"
                  data-fx-params='{"drift":0,"grainMotion":0}'
                >
                  <div className="stage stage--fade-b">
                    <div
                      className="at-rise fit to-edge"
                      style={{
                        ['--fit-max' as string]: '400px',
                        ['--ax' as string]: 'max(24px, 50% - 200px)',
                        ['--ay' as string]: '36px',
                        ['--ay-sm' as string]: '16px',
                      }}
                    >
                      <div
                        className="ui ui-panel ui-stat"
                        data-ui="stat"
                        data-ui-opts='{"fill":true}'
                        data-from="10.6"
                        data-to="12.5"
                        data-suffix={isUk ? ' т' : ' t'}
                      >
                        <div className="ui-stat__head">
                          <div className="ui-stat__top">
                            <span className="ui-stat__label">
                              {isUk ? 'Загальний тоннаж' : 'Total tonnage'}
                            </span>
                            <span className="ui-stat__range">
                              {isUk ? '6 тижнів поспіль' : '6 weeks streak'}
                            </span>
                          </div>
                          <div className="ui-stat__line">
                            <span className="ui-stat__num" data-stat-num="">
                              {isUk ? '12.5 т' : '12.5 t'}
                            </span>
                            <span className="ui-chip ui-chip--plain ui-stat__delta">
                              {isUk ? '4 сесії' : '4 sessions'}
                            </span>
                            <span className="ui-stat__sub">
                              {isUk ? '3 спільні з партнером' : '3 with partner'}
                            </span>
                          </div>
                        </div>
                        <div className="ui-stat__chart">
                          <svg
                            className="ui-stat__svg"
                            viewBox="0 0 400 120"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <path
                              className="ui-stat__grid"
                              d="M0 30.5H400M0 60.5H400M0 90.5H400"
                            />
                            <path className="ui-stat__cover" fillRule="evenodd" d="" />
                            <g className="ui-stat__bars">
                              <rect rx="3" x="0.00" y="54" width="21.14" height="66" />
                              <rect rx="3" x="29.14" y="46" width="21.14" height="74" />
                              <rect rx="3" x="58.29" y="50" width="21.14" height="70" />
                              <rect rx="3" x="87.43" y="42" width="21.14" height="78" />
                              <rect rx="3" x="116.57" y="44" width="21.14" height="76" />
                              <rect rx="3" x="145.71" y="36" width="21.14" height="84" />
                              <rect rx="3" x="174.86" y="40" width="21.14" height="80" />
                              <rect rx="3" x="204.00" y="32" width="21.14" height="88" />
                              <rect rx="3" x="233.14" y="35" width="21.14" height="85" />
                              <rect rx="3" x="262.29" y="28" width="21.14" height="92" />
                              <rect rx="3" x="291.43" y="30" width="21.14" height="90" />
                              <rect rx="3" x="320.57" y="24" width="21.14" height="96" />
                              <rect rx="3" x="349.71" y="26" width="21.14" height="94" />
                              <rect rx="3" x="378.86" y="18" width="21.14" height="102" />
                            </g>
                          </svg>
                          <div className="ui-stat__axis" aria-hidden="true">
                            <span>{isUk ? 'Пн · 2500 кг' : 'Mon · 2500 kg'}</span>
                            <span>{isUk ? 'Ср · 2880 кг' : 'Wed · 2880 kg'}</span>
                            <span>{isUk ? 'Сб · 3000 кг' : 'Sat · 3000 kg'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Screen 4: Onboarding in 3 steps + gym floor photo + dealt moment marquee-row */}
        <section className="section" id="gyms" aria-labelledby="gyms-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="gyms-h">
                {isUk
                  ? 'Від реєстрації до першої пари за 3 кроки'
                  : 'From registration to your first pair in 3 steps'}
              </h2>
              <p>
                {isUk
                  ? 'Створіть акаунт, заповніть ціль, рівень і зручний зал — система одразу сформує список сумісних кандидатів у Києві.'
                  : 'Create an account, pick your goal, level, and club — and immediately see compatible partners in Kyiv.'}
              </p>
            </div>

            <div className="grid gyms-split">
              <div className="span-5 stack-5">
                <ul className="rows">
                  <li>
                    <span className="rows__name">
                      {isUk ? '1. Реєстрація та ціль' : '1. Sign up & pick your goal'}
                    </span>
                    <span className="rows__value">{isUk ? '5 цілей' : '5 goals'}</span>
                    <p>
                      {isUk
                        ? 'Набір маси, сила, схуднення чи витривалість — від початківця до просунутого.'
                        : 'Muscle gain, strength, fat loss, or endurance — from beginner to advanced.'}
                    </p>
                  </li>
                  <li>
                    <span className="rows__name">
                      {isUk ? '2. Вкажіть клуб і розклад' : '2. Choose your gym & schedule'}
                    </span>
                    <span className="rows__value">{isUk ? '2 клуби' : '2 clubs'}</span>
                    <p>
                      {isUk
                        ? 'SportLife Поділ або Либідська та часове вікно вранці, в обід чи ввечері.'
                        : 'SportLife Podil or Lybidska with morning, midday, or evening slots.'}
                    </p>
                  </li>
                  <li>
                    <span className="rows__name">
                      {isUk ? '3. Запросіть у пару' : '3. Invite to pair'}
                    </span>
                    <span className="rows__value">{isUk ? '12 профілів' : '12 profiles'}</span>
                    <p>
                      {isUk
                        ? 'Надішліть запит напарнику, узгодьте програму в чаті та фіксуйте тоннаж.'
                        : 'Send a pair request, align on your workout plan in chat, and log tonnage.'}
                    </p>
                  </li>
                </ul>
                <p>
                  <Link className="link" href="/register">
                    {isUk ? 'Створити акаунт' : 'Create an account'}
                  </Link>
                </p>
              </div>

              <div className="frame frame--photo gyms-photo span-6 start-7">
                <img
                  className="frame__img"
                  src="/assets/img/photo-f163180817.webp"
                  srcSet="/assets/img/photo-f163180817-500.webp 500w, /assets/img/photo-f163180817-960.webp 960w, /assets/img/photo-f163180817.webp 1280w"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  width={1280}
                  height={962}
                  alt={
                    isUk
                      ? 'Тренувальна зала з кардіотренажерами та функціональною зоною'
                      : 'Gym floor with cardio machines and functional training area'
                  }
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="General fitness club training floor"
                />
              </div>
            </div>

            <div className="gyms-marquee">
              <p className="t-label">
                {isUk
                  ? 'Клуби, цілі та часові слоти GymBrosUK'
                  : 'GymBrosUK clubs, goals, and time slots'}
              </p>
              <div data-moment="marquee-row" data-moment-opts='{"speed": 34}'>
                <ul className="mo-mq__track">
                  <li>{isUk ? 'SportLife Поділ' : 'SportLife Podil'}</li>
                  <li>{isUk ? 'SportLife Либідська' : 'SportLife Lybidska'}</li>
                  <li>{isUk ? 'Київ' : 'Kyiv'}</li>
                  <li>{isUk ? 'Набір маси' : 'Muscle gain'}</li>
                  <li>{isUk ? 'Сила 5×5' : 'Strength 5x5'}</li>
                  <li>{isUk ? 'Схуднення' : 'Fat loss'}</li>
                  <li>{isUk ? 'Витривалість' : 'Endurance'}</li>
                  <li>{isUk ? 'Загальна підтримка' : 'General fitness'}</li>
                  <li>{isUk ? 'Ранок 07:00' : 'Morning 07:00'}</li>
                  <li>{isUk ? 'Вечір після 18:00' : 'Evening after 18:00'}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Screen 5: Closing + Footer (dealt: close-type + footer-statement) */}
      <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">
                {isUk
                  ? 'Знайдіть напарника на наступне тренування'
                  : 'Find a partner for your next workout'}
              </h2>
              <p>
                {isUk
                  ? 'Швидка реєстрація, анкета з 4 кроків та 12 профілів у клубах SportLife у Києві.'
                  : 'Quick registration, 4-step onboarding, and 12 profiles across SportLife clubs in Kyiv.'}
              </p>
            </div>
            <Link className="btn btn--primary btn--xl btn--wide" href="/register">
              {isUk ? 'Зареєструватися' : 'Create account'}
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </Link>
          </div>

          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">
                  <span className="mark mark--initial" aria-hidden="true">
                    G
                  </span>
                  GymBrosUK
                </a>
                <p className="footer__lede">
                  {isUk
                    ? 'Пошук партнера для тренувань у спортзалі за ціллю, рівнем і графіком.'
                    : 'Gym partner matching by training goal, experience level, and schedule.'}
                </p>
              </div>

              <div className="span-2 footer__col">
                <h3>{isUk ? 'Підбір' : 'Matching'}</h3>
                <ul>
                  <li>
                    <Link href="/onboarding">{isUk ? 'Онбординг' : 'Onboarding'}</Link>
                  </li>
                  <li>
                    <Link href="/matches">{isUk ? 'Партнери' : 'Partners'}</Link>
                  </li>
                  <li>
                    <Link href="/requests">{isUk ? 'Запити' : 'Requests'}</Link>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>{isUk ? 'Спільні сесії' : 'Sessions'}</h3>
                <ul>
                  <li>
                    <Link href="/pairs">{isUk ? 'Мої пари' : 'My pairs'}</Link>
                  </li>
                  <li>
                    <Link href="/chat">{isUk ? 'Чат' : 'Chat'}</Link>
                  </li>
                  <li>
                    <Link href="/schedule">{isUk ? 'Розклад' : 'Schedule'}</Link>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>{isUk ? 'Прогрес' : 'Progress'}</h3>
                <ul>
                  <li>
                    <Link href="/dashboard">{isUk ? 'Дашборд' : 'Dashboard'}</Link>
                  </li>
                  <li>
                    <Link href="/workouts/new">{isUk ? 'Тренування' : 'Log workout'}</Link>
                  </li>
                  <li>
                    <Link href="/goals/new">{isUk ? 'Спільна мета' : 'Shared goal'}</Link>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>{isUk ? 'Акаунт' : 'Account'}</h3>
                <ul>
                  <li>
                    <Link href="/register">{isUk ? 'Реєстрація' : 'Sign up'}</Link>
                  </li>
                  <li>
                    <Link href="/login">{isUk ? 'Увійти' : 'Log in'}</Link>
                  </li>
                  <li>
                    <Link href="/profile">{isUk ? 'Профіль' : 'Profile'}</Link>
                  </li>
                  <li>
                    <Link href="/rating">{isUk ? 'Оцінити пару' : 'Rate partner'}</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer__legal">
              <span>© 2026 GymBrosUK</span>
              <details className="credits">
                <summary>Photographs via Wikimedia Commons</summary>
                <p>
                  Deadlift and dumbbell grip by Nenad Stojkovic (CC BY 2.0); Olympic barbell by
                  Tomáš Pilík (CC BY-SA 3.0); health club interior by R. Henrik Nilsson (CC BY
                  4.0); all via Wikimedia Commons.
                </p>
              </details>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
