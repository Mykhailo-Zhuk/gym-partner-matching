import Link from 'next/link';
import { GYMS, GOAL_LABEL, LEVEL_LABEL, PARTNERS } from '../lib/mock';

const GYM_NAME_BY_ID = Object.fromEntries(GYMS.map((g) => [g.id, g.name]));

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function Home() {
  const previewPartners = PARTNERS.slice(0, 9);

  return (
    <>
      <main id="top">
        {/* Screen 1: Hero Triptych (dealt: triptych) */}
        <section className="hero hero--triptych" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="span-3">
                <h1 id="hero-h">Пошук партнера у спортзал</h1>
                <p className="hero__lead">
                  Підбір напарника для тренувань за ціллю, рівнем і розкладом у 2 клубах SportLife
                  у Києві. 12 активних профілів у каталозі.
                </p>
              </div>

              <div
                className="ly-collage span-6 start-4"
                role="img"
                aria-label="Колаж карток підбору напарників, розкладу спільних тренувань і фотографій тренажерного залу GymBrosUK"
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
                      data-subject="Станова тяга зі штангою у спортзалі"
                      style={{ objectPosition: '50% 55%' }}
                    />
                  </div>
                  <div className="ly-piece pc-list" style={{ left: '4%', top: '6%', width: '50%' }}>
                    <h4>Підбір у Києві</h4>
                    <div className="it is-match">
                      <b>Дмитро Савченко</b>
                      <span>4.3</span>
                      <small>Сила · SportLife Поділ</small>
                    </div>
                    <div className="it">
                      <b>Олексій Коваль</b>
                      <span>3.6</span>
                      <small>Набір маси · після 18:00</small>
                    </div>
                    <div className="it">
                      <b>Марія Шевченко</b>
                      <span>5.0</span>
                      <small>Схуднення · ранок 07:00</small>
                    </div>
                    <div className="it">
                      <b>Артем Бондар</b>
                      <span>4.2</span>
                      <small>Сила · після 17:00</small>
                    </div>
                    <div className="it">
                      <b>Сергій Мельник</b>
                      <span>4.9</span>
                      <small>Набір маси · після 18:00</small>
                    </div>
                  </div>
                  <div className="ly-piece pc-filter" style={{ left: '51%', top: '10%', width: '45%' }}>
                    <span className="lbl">Фільтр пари · Київ</span>
                    <div className="field-row">
                      <span>Ціль: Сила</span>
                      <i>18:00+</i>
                    </div>
                    <div className="row">
                      <span>Тільки SportLife Поділ</span>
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
                      data-subject="Гантель у руці під час силового тренування"
                      style={{ objectPosition: '32% 62%' }}
                    />
                    <div>
                      <strong>Спільна пара на вівторок і четвер</strong>
                      <small>SportLife Поділ · вечір 19:00</small>
                    </div>
                  </div>
                  <div
                    className="ly-piece pc-chat-dark"
                    style={{ left: '54%', top: '38%', width: '42%', height: '58%' }}
                  >
                    <strong>Чат · Дмитро</strong>
                    <div className="msg">Встигаєш о 19:00 на жим?</div>
                    <div className="msg msg--me">Так, буду біля стійки о 18:55.</div>
                  </div>
                  <div className="ly-piece pc-metric" style={{ left: '42%', top: '10%', width: '42%' }}>
                    <span>Тоннаж тижня</span>
                    <strong>12 450 кг</strong>
                    <span>6 тижнів поспіль у парі</span>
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
                      data-subject="Олімпійська штанга на гумовому помості"
                      style={{ objectPosition: '50% 50%' }}
                    />
                  </div>
                  <div className="ly-piece pc-metric" style={{ left: '6%', top: '58%', width: '44%' }}>
                    <span>Активні пари</span>
                    <strong>3 партнери</strong>
                    <span>Поділ та Либідська</span>
                  </div>
                  <div
                    className="ly-piece pc-sched"
                    style={{ left: '54%', top: '48%', width: '42%', height: '48%' }}
                  >
                    <b>Розклад тижня</b>
                    <div className="ln">
                      <span>Дмитро · Понеділок</span>
                      <em>19:00</em>
                    </div>
                    <div className="ln">
                      <span>Сергій · Середа</span>
                      <em>18:00</em>
                    </div>
                    <div className="ln">
                      <span>Іван · Субота</span>
                      <em>10:00</em>
                    </div>
                  </div>
                </div>
              </div>

              <div className="span-3 start-10 hero__cta">
                <Link className="btn btn--primary" href="/onboarding">
                  Почати онбординг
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
                <h2 id="app-h">Каталог партнерів і діалог пари в одному вікні</h2>
              </div>
              <div className="span-6 start-7 stack-4">
                <p>
                  Порівнюйте кандидатів за ціллю, досвідом і клубом, відкривайте діалог з обраним
                  напарником та узгоджуйте програму на тиждень.
                </p>
                <p>
                  <Link className="link" href="/matches">
                    Відкрити каталог партнерів
                  </Link>
                </p>
              </div>
            </div>

            <div
              className="ui app fill"
              role="img"
              aria-label="Інтерфейс GymBrosUK: список партнерів за ціллю та активний чат із Дмитром Савченком про тренування о 19:00"
              data-ui-pause-host=""
            >
              <div className="app__pane app__pane--list">
                <div
                  className="ui ui-panel ui-win"
                  data-ui="window"
                  data-open="Вільний"
                  data-work="Запит"
                  data-done="У парі"
                >
                  <div className="ui-win__bar">
                    <span className="ui-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ui-win__crumb">
                      GymBrosUK <i>/</i> <b>Партнери</b>
                    </span>
                    <span className="ui-spacer" />
                    <span className="ui-win__search" aria-hidden="true">
                      <svg className="ui-icon" viewBox="0 0 16 16">
                        <circle cx="7" cy="7" r="4.5" />
                        <path d="m10.5 10.5 3 3" />
                      </svg>
                      <span className="ui-win__ph">Пошук</span>
                      <span className="ui-kbd">/</span>
                    </span>
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav is-on">
                        Усі<em>12</em>
                      </span>
                      <span className="ui-win__nav">
                        Запити<em>3</em>
                      </span>
                      <span className="ui-win__nav">
                        Пари<em>3</em>
                      </span>
                      <span className="ui-win__nav">Чат</span>
                      <span className="ui-win__label">Клуби</span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>Поділ
                      </span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>Либідська
                      </span>
                    </nav>
                    <div className="ui-win__main">
                      <div className="ui-win__cols" aria-hidden="true">
                        <span>Партнер</span>
                        <span>Ціль і зал</span>
                        <span>Статус</span>
                        <span>Рейтинг</span>
                      </div>
                      <ul className="ui-win__rows">
                        {previewPartners.map((p, idx) => {
                          const tone = String((idx % 5) + 1);
                          const statusClass =
                            idx === 1 || idx === 4 || idx === 6
                              ? 'ui-win__st is-done'
                              : idx === 0
                              ? 'ui-win__st is-you'
                              : 'ui-win__st';
                          const statusText =
                            idx === 1 || idx === 4 || idx === 6
                              ? 'У парі'
                              : idx === 0
                              ? 'Запит'
                              : 'Вільний';
                          return (
                            <li className="ui-win__row" data-row="" key={p.id}>
                              <span className="ui-avatar" data-tone={tone}>
                                {initialsOf(p.name)}
                              </span>
                              <span className="ui-win__who">{p.name}</span>
                              <span className="ui-win__sub">
                                {GOAL_LABEL[p.goal]} · {LEVEL_LABEL[p.level]} ·{' '}
                                {GYM_NAME_BY_ID[p.gymId]}
                              </span>
                              <span className={statusClass} data-st="">
                                {statusText}
                              </span>
                              <span className="ui-win__age">{p.ratingAverage ?? '—'}</span>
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
                      ДС
                    </span>
                    <div className="ui-title">Дмитро Савченко</div>
                    <span className="ui-chat__online">SportLife Поділ</span>
                    <span className="ui-spacer" />
                  </div>
                  <div className="ui-chat__body">
                    <div className="ui-chat__day">Сьогодні, 12:10</div>
                    <div className="ui-msg ui-msg--me" data-chat-q="">
                      <span className="ui-msg__text">
                        Привіт, встигаєш сьогодні на силову о 19:00?
                      </span>
                    </div>
                    <div className="ui-msg ui-msg--bot" data-chat-a="">
                      <span className="ui-avatar ui-msg__av" data-tone="3" aria-hidden="true">
                        ДС
                      </span>
                      <span className="ui-msg__col">
                        <span className="ui-chat__typing" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="ui-chat__answer">
                          Так, якраз закінчую роботу. Зробимо <b>жим 5×5 та плечі</b> у залі на
                          Подолі.
                        </span>
                        <span className="ui-chat__srcs">
                          <span className="ui-chat__src">SportLife Поділ</span>
                          <span className="ui-chat__src">Понеділок · 19:00</span>
                        </span>
                      </span>
                    </div>
                    <div className="ui-msg ui-msg--me">
                      <span className="ui-msg__text">
                        Домовились, я буду біля стійки жиму о 18:55.
                      </span>
                    </div>
                    <div className="ui-msg ui-msg--bot">
                      <span className="ui-avatar ui-msg__av" data-tone="3" aria-hidden="true">
                        ДС
                      </span>
                      <span className="ui-msg__col">
                        <span className="ui-chat__answer">
                          Записав у розклад пари. Після підходів внесемо тоннаж у спільний дашборд.
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="ui-chat__input">
                    <span className="ui-chat__ph">Напишіть напарнику</span>
                    <span className="ui-chat__send" aria-hidden="true">
                      <svg viewBox="0 0 16 16" width="14" height="14">
                        <path
                          d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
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
                  Чотири інструменти для пари.{' '}
                  <span className="muted">Пошук, запити, чат і спільний тоннаж.</span>
                </h2>
              </div>
              <div className="grid">
                <article className="card card--row card--open span-6">
                  <h3>Фільтруйте партнерів за ціллю</h3>
                  <p>
                    Оберіть набір маси, силу чи схуднення, рівень досвіду та свій клуб SportLife у
                    Києві.
                  </p>
                  <Link className="link card__link" href="/matches">
                    Перейти до каталогу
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
                            <div className="ui-title">Критерії підбору</div>
                            <span className="ui-spacer" />
                            <div className="ui-meta" data-checks-count="">
                              4 з 5
                            </div>
                          </div>
                          <div className="ui-checks__bar">
                            <i data-checks-bar="" style={{ ['--k' as string]: '0.8' }} />
                          </div>
                          <ul className="ui-checks__list">
                            <li className="ui-check is-done">
                              <span className="ui-check__box">
                                <svg viewBox="0 0 16 16">
                                  <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                                </svg>
                              </span>
                              <span className="ui-check__label">Ціль: Сила (базова програма)</span>
                            </li>
                            <li className="ui-check is-done">
                              <span className="ui-check__box">
                                <svg viewBox="0 0 16 16">
                                  <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                                </svg>
                              </span>
                              <span className="ui-check__label">Рівень: Середній</span>
                            </li>
                            <li className="ui-check is-done">
                              <span className="ui-check__box">
                                <svg viewBox="0 0 16 16">
                                  <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                                </svg>
                              </span>
                              <span className="ui-check__label">Клуб: SportLife Поділ</span>
                            </li>
                            <li className="ui-check is-done">
                              <span className="ui-check__box">
                                <svg viewBox="0 0 16 16">
                                  <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                                </svg>
                              </span>
                              <span className="ui-check__label">Графік: вечір після 18:00</span>
                            </li>
                            <li className="ui-check">
                              <span className="ui-check__box">
                                <svg viewBox="0 0 16 16">
                                  <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                                </svg>
                              </span>
                              <span className="ui-check__label">Надіслати запрошення в пару</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article className="card card--row card--open span-6">
                  <h3>Підтверджуйте вхідні запити</h3>
                  <p>
                    Переглядайте рівень, ціль і клуб кожного кандидата перед тим як підтвердити
                    спільну пару.
                  </p>
                  <Link className="link card__link" href="/requests">
                    Відкрити запити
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
                            <li className="ui-note">
                              <span className="ui-avatar ui-note__av" data-tone="1" aria-hidden="true">
                                БМ
                              </span>
                              <span className="ui-note__text">
                                <span className="ui-note__title">
                                  Богдан Мороз<time>2 год</time>
                                </span>
                                <span className="ui-note__body">
                                  Просунутий · Схуднення · SportLife Поділ
                                </span>
                              </span>
                              <span className="ui-btn ui-btn--sm ui-note__btn">Прийняти</span>
                            </li>
                            <li className="ui-note">
                              <span className="ui-avatar ui-note__av" data-tone="4" aria-hidden="true">
                                ІВ
                              </span>
                              <span className="ui-note__text">
                                <span className="ui-note__title">
                                  Ірина Вознюк<time>5 год</time>
                                </span>
                                <span className="ui-note__body">
                                  Середній · Підтримка · SportLife Либідська
                                </span>
                              </span>
                            </li>
                            <li className="ui-note">
                              <span className="ui-avatar ui-note__av" data-tone="2" aria-hidden="true">
                                ВР
                              </span>
                              <span className="ui-note__text">
                                <span className="ui-note__title">
                                  Владислав Руденко<time>вчора</time>
                                </span>
                                <span className="ui-note__body">
                                  Початківець · Набір маси · SportLife Поділ
                                </span>
                              </span>
                            </li>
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
                <h3>Узгоджуйте час у чаті пари</h3>
                <p>
                  Плануйте день, робочі ваги та страхування в окремій бесіді без сторонніх
                  месенджерів.
                </p>
                <Link className="link card__link" href="/chat">
                  Перейти до чату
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
                            СМ
                          </span>
                          <div className="ui-title">Сергій Мельник</div>
                          <span className="ui-chat__online">Активна пара</span>
                          <span className="ui-spacer" />
                        </div>
                        <div className="ui-chat__body">
                          <div className="ui-chat__day">Середа · 18:00</div>
                          <div className="ui-msg ui-msg--me" data-chat-q="">
                            <span className="ui-msg__text">
                              Сергію, підтверджуємо завтра на 18:00 у Подолі?
                            </span>
                          </div>
                          <div className="ui-msg ui-msg--bot" data-chat-a="">
                            <span className="ui-avatar ui-msg__av" data-tone="5" aria-hidden="true">
                              СМ
                            </span>
                            <span className="ui-msg__col">
                              <span className="ui-chat__answer">
                                Запиши мене на завтра. Почнемо зі <b>спини 4×8 по 90 кг</b>.
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="ui-chat__input">
                          <span className="ui-chat__ph">Напишіть повідомлення</span>
                          <span className="ui-chat__send" aria-hidden="true">
                            <svg viewBox="0 0 16 16" width="14" height="14">
                              <path
                                d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              <article className="card card--row card--open span-6">
                <h3>Відстежуйте тоннаж і серії</h3>
                <p>
                  Спільний дашборд зберігає підходи, сумарну вагу тижня, серію тижнів поспіль і
                  відкриті бейджі.
                </p>
                <Link className="link card__link" href="/dashboard">
                  Відкрити дашборд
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
                        data-suffix=" т"
                      >
                        <div className="ui-stat__head">
                          <div className="ui-stat__top">
                            <span className="ui-stat__label">Загальний тоннаж пари</span>
                            <span className="ui-stat__range">6 тижнів поспіль</span>
                          </div>
                          <div className="ui-stat__line">
                            <span className="ui-stat__num" data-stat-num="">
                              12.5 т
                            </span>
                            <span className="ui-chip ui-chip--plain ui-stat__delta">4 сесії</span>
                            <span className="ui-stat__sub">3 спільні з партнером</span>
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
                            <span>Пн · 2500 кг</span>
                            <span>Ср · 2880 кг</span>
                            <span>Сб · 3000 кг</span>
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
              <h2 id="gyms-h">Від анкети до першої пари за 3 кроки</h2>
              <p>
                Заповніть ціль, рівень і зручний зал — система одразу сформує список сумісних
                кандидатів у Києві.
              </p>
            </div>

            <div className="grid gyms-split">
              <div className="span-5 stack-5">
                <ul className="rows">
                  <li>
                    <span className="rows__name">1. Оберіть ціль і рівень</span>
                    <span className="rows__value">5 цілей</span>
                    <p>Набір маси, сила, схуднення чи витривалість — від початківця до просунутого.</p>
                  </li>
                  <li>
                    <span className="rows__name">2. Вкажіть клуб і розклад</span>
                    <span className="rows__value">2 клуби</span>
                    <p>SportLife Поділ або Либідська та часове вікно вранці, в обід чи ввечері.</p>
                  </li>
                  <li>
                    <span className="rows__name">3. Запросіть у пару</span>
                    <span className="rows__value">12 профілів</span>
                    <p>Надішліть запит напарнику, узгодьте програму в чаті та фіксуйте тоннаж.</p>
                  </li>
                </ul>
                <p>
                  <Link className="link" href="/onboarding">
                    Пройти анкету онбордингу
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
                  alt="Тренувальна зала з кардіотренажерами та функціональною зоною"
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="Загальна тренувальна зона фітнес-клубу"
                />
              </div>
            </div>

            <div className="gyms-marquee">
              <p className="t-label">Клуби, цілі та часові слоти GymBrosUK</p>
              <div data-moment="marquee-row" data-moment-opts='{"speed": 34}'>
                <ul className="mo-mq__track">
                  <li>SportLife Поділ</li>
                  <li>SportLife Либідська</li>
                  <li>Київ</li>
                  <li>Набір маси</li>
                  <li>Сила 5×5</li>
                  <li>Схуднення</li>
                  <li>Витривалість</li>
                  <li>Загальна підтримка</li>
                  <li>Ранок 07:00</li>
                  <li>Вечір після 18:00</li>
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
              <h2 id="close-h">Знайдіть напарника на наступне тренування</h2>
              <p>Чотири кроки анкети та 12 профілів у клубах SportLife у Києві.</p>
            </div>
            <Link className="btn btn--primary btn--xl btn--wide" href="/onboarding">
              Почати онбординг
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
                  Пошук партнера для тренувань у спортзалі за ціллю, рівнем і графіком.
                </p>
              </div>

              <div className="span-2 footer__col">
                <h3>Підбір</h3>
                <ul>
                  <li>
                    <Link href="/onboarding">Онбординг</Link>
                  </li>
                  <li>
                    <Link href="/matches">Партнери</Link>
                  </li>
                  <li>
                    <Link href="/requests">Запити</Link>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>Спільні сесії</h3>
                <ul>
                  <li>
                    <Link href="/pairs">Мої пари</Link>
                  </li>
                  <li>
                    <Link href="/chat">Чат</Link>
                  </li>
                  <li>
                    <Link href="/schedule">Розклад</Link>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>Прогрес</h3>
                <ul>
                  <li>
                    <Link href="/dashboard">Дашборд</Link>
                  </li>
                  <li>
                    <Link href="/workouts/new">Тренування</Link>
                  </li>
                  <li>
                    <Link href="/goals/new">Спільна мета</Link>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>Акаунт</h3>
                <ul>
                  <li>
                    <Link href="/login">Увійти</Link>
                  </li>
                  <li>
                    <Link href="/profile">Профіль</Link>
                  </li>
                  <li>
                    <Link href="/rating">Оцінити пару</Link>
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
