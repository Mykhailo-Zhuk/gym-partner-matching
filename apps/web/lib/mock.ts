// GymBrosUK — web demo (Next.js).
// Mock-only domain that mirrors the Prisma schema for a self-contained Vercel demo.
// No DB — everything lives in memory. Persistence beyond reload -> localStorage by callers.

import type { Locale } from './i18n';

export type Level = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type Goal = 'MASS' | 'CUT' | 'STRENGTH' | 'ENDURANCE' | 'GENERAL';

export interface Gym {
  id: string;
  name: string;
  nameEn: string;
  city: string;
  cityEn: string;
}

export interface Partner {
  id: string;
  name: string;
  nameEn: string;
  avatar: string;
  level: Level;
  goal: Goal;
  schedule: string;
  scheduleEn: string;
  gymId: string;
  bio: string;
  bioEn: string;
  ratingAverage: number | null;
  ratingCount: number;
  matchCount: number;
}

export interface ChatMessage {
  id: string;
  fromMe: boolean;
  body: string;
  bodyEn: string;
  at: string;
  atEn: string;
}

export interface Conversation {
  id: string;
  partnerId: string;
  partnerName: string;
  partnerNameEn: string;
  partnerAvatar: string;
  gymId: string;
  preview: string;
  previewEn: string;
  messages: ChatMessage[];
}

export const GYMS: Gym[] = [
  { id: 'podil', name: 'SportLife Поділ', nameEn: 'SportLife Podil', city: 'Київ', cityEn: 'Kyiv' },
  { id: 'lybidska', name: 'SportLife Либідська', nameEn: 'SportLife Lybidska', city: 'Київ', cityEn: 'Kyiv' },
];

export const LEVEL_LABEL: Record<Level, string> = {
  BEGINNER: 'Початківець',
  INTERMEDIATE: 'Середній',
  ADVANCED: 'Просунутий',
};

export const LEVEL_LABEL_EN: Record<Level, string> = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
};

export const GOAL_LABEL: Record<Goal, string> = {
  MASS: 'Набір маси',
  CUT: 'Схуднення',
  STRENGTH: 'Сила',
  ENDURANCE: 'Витривалість',
  GENERAL: 'Загальна підтримка',
};

export const GOAL_LABEL_EN: Record<Goal, string> = {
  MASS: 'Muscle gain',
  CUT: 'Fat loss',
  STRENGTH: 'Strength',
  ENDURANCE: 'Endurance',
  GENERAL: 'General fitness',
};

export function getLevelLabel(level: Level, locale: Locale): string {
  return locale === 'uk' ? LEVEL_LABEL[level] : LEVEL_LABEL_EN[level];
}

export function getGoalLabel(goal: Goal, locale: Locale): string {
  return locale === 'uk' ? GOAL_LABEL[goal] : GOAL_LABEL_EN[goal];
}

export function getGymName(gymId: string, locale: Locale): string {
  const gym = GYMS.find((g) => g.id === gymId);
  if (!gym) return '';
  return locale === 'uk' ? gym.name : gym.nameEn;
}

// Same cast as the seed: ~2/3 train at Podil, rest at Lybidska.
const gymFor = (i: number): string => (i % 3 === 2 ? 'lybidska' : 'podil');

const PARTNER_SEED: Array<Omit<Partner, 'gymId' | 'ratingAverage' | 'ratingCount' | 'matchCount'>> = [
  {
    id: 'p1',
    name: 'Олексій Коваль',
    nameEn: 'Oleksii Koval',
    avatar: 'ОК',
    level: 'BEGINNER',
    goal: 'MASS',
    schedule: 'вечір після 18:00',
    scheduleEn: 'evening after 18:00',
    bio: 'Хочу набрати масу, шукаю напарника на вечірні тренування.',
    bioEn: 'Focused on muscle gain, looking for an evening training partner.',
  },
  {
    id: 'p2',
    name: 'Дмитро Савченко',
    nameEn: 'Dmytro Savchenko',
    avatar: 'ДС',
    level: 'INTERMEDIATE',
    goal: 'STRENGTH',
    schedule: 'вечір після 19:00',
    scheduleEn: 'evening after 19:00',
    bio: 'Силові 4 рази на тиждень. Люблю базову програму.',
    bioEn: 'Strength training 4 times a week. Compound lifts focus.',
  },
  {
    id: 'p3',
    name: 'Марія Шевченко',
    nameEn: 'Mariia Shevchenko',
    avatar: 'МШ',
    level: 'BEGINNER',
    goal: 'CUT',
    schedule: 'ранок 07:00',
    scheduleEn: 'morning 07:00',
    bio: 'Схуднення + фулбоді. Цікаво з напарницею.',
    bioEn: 'Fat loss + full-body workouts. Morning sessions.',
  },
  {
    id: 'p4',
    name: 'Артем Бондар',
    nameEn: 'Artem Bondar',
    avatar: 'АБ',
    level: 'ADVANCED',
    goal: 'STRENGTH',
    schedule: 'вечір після 17:00',
    scheduleEn: 'evening after 17:00',
    bio: 'Пауерліфтинг, жим 140. Шукаю серйозну пару.',
    bioEn: 'Powerlifting, 140 kg bench. Looking for a committed partner.',
  },
  {
    id: 'p5',
    name: 'Сергій Мельник',
    nameEn: 'Serhii Melnyk',
    avatar: 'СМ',
    level: 'INTERMEDIATE',
    goal: 'MASS',
    schedule: 'вечір після 18:00',
    scheduleEn: 'evening after 18:00',
    bio: 'Маю 2 роки стажу, хочу більшої маси й дисципліни.',
    bioEn: '2 years of lifting, building size and consistency.',
  },
  {
    id: 'p6',
    name: 'Олена Кравець',
    nameEn: 'Olena Kravets',
    avatar: 'ОК',
    level: 'INTERMEDIATE',
    goal: 'GENERAL',
    schedule: 'ранок 08:00',
    scheduleEn: 'morning 08:00',
    bio: 'Загальна підтримка форми, легкий кардіо + силові.',
    bioEn: 'General fitness, light cardio + strength sessions.',
  },
  {
    id: 'p7',
    name: 'Іван Петренко',
    nameEn: 'Ivan Petrenko',
    avatar: 'ІП',
    level: 'BEGINNER',
    goal: 'MASS',
    schedule: 'вечір після 18:00',
    scheduleEn: 'evening after 18:00',
    bio: 'Новачок, дуже мотивований, хочу з ким ходити регулярно.',
    bioEn: 'Beginner, highly motivated to stay consistent.',
  },
  {
    id: 'p8',
    name: 'Андрій Ткаченко',
    nameEn: 'Andrii Tkachenko',
    avatar: 'АТ',
    level: 'ADVANCED',
    goal: 'ENDURANCE',
    schedule: 'обід 12:00',
    scheduleEn: 'midday 12:00',
    bio: 'Функціоналка, витривалість, кросфіт.',
    bioEn: 'Functional training, endurance, and conditioning.',
  },
  {
    id: 'p9',
    name: 'Назар Гончар',
    nameEn: 'Nazar Honchar',
    avatar: 'НГ',
    level: 'BEGINNER',
    goal: 'CUT',
    schedule: 'вечір після 20:00',
    scheduleEn: 'evening after 20:00',
    bio: 'Після скидання 10 кг хочу тримати темп із напарником.',
    bioEn: 'Down 10 kg and keeping the pace with a training partner.',
  },
  {
    id: 'p10',
    name: 'Роман Білик',
    nameEn: 'Roman Bilyk',
    avatar: 'РБ',
    level: 'INTERMEDIATE',
    goal: 'MASS',
    schedule: 'ранок 06:30',
    scheduleEn: 'morning 06:30',
    bio: 'Ранкові тренування, 5×5 схема.',
    bioEn: 'Early morning workouts, 5x5 routine.',
  },
  {
    id: 'p11',
    name: 'Софія Литвин',
    nameEn: 'Sofiia Lytvyn',
    avatar: 'СЛ',
    level: 'BEGINNER',
    goal: 'CUT',
    schedule: 'вечір після 18:30',
    scheduleEn: 'evening after 18:30',
    bio: 'Двічі на тиждень, починаю серйозно.',
    bioEn: 'Twice a week, starting a structured routine.',
  },
  {
    id: 'p12',
    name: 'Віталій Скляр',
    nameEn: 'Vitalii Skliar',
    avatar: 'ВС',
    level: 'ADVANCED',
    goal: 'STRENGTH',
    schedule: 'вечір після 19:30',
    scheduleEn: 'evening after 19:30',
    bio: '3 роки стажу, строга силова програма.',
    bioEn: '3 years of experience, strict strength program.',
  },
];

export const PARTNERS: Partner[] = PARTNER_SEED.map((p, i) => ({
  ...p,
  gymId: gymFor(i),
  ratingAverage: Math.round((3.6 + ((i * 7) % 15) / 10) * 10) / 10,
  ratingCount: 1 + ((i * 3) % 40),
  matchCount: i % 4,
}));

export const ME = {
  id: 'me',
  name: 'Тарас',
  nameEn: 'Taras',
  avatar: 'ТР',
  level: 'INTERMEDIATE' as Level,
  goal: 'STRENGTH' as Goal,
  schedule: 'вечір після 18:00',
  scheduleEn: 'evening after 18:00',
  gymId: 'podil',
  bio: 'Силові + трохи кардіо. Шукаю стабільного партнера.',
  bioEn: 'Strength + light cardio. Looking for a consistent partner.',
};

export interface SearchFilters {
  goal?: Goal;
  level?: Level;
  schedule?: string;
  gymId?: string;
  query?: string;
}

/** Mirror matching.service.search: filter active partners, return up to N. */
export function searchPartners(filters: SearchFilters, take = 12): Partner[] {
  const q = filters.query?.trim().toLowerCase() ?? '';
  return PARTNERS.filter((p) => {
    if (filters.goal && p.goal !== filters.goal) return false;
    if (filters.level && p.level !== filters.level) return false;
    if (filters.schedule && !p.schedule.toLowerCase().includes(filters.schedule.toLowerCase())) return false;
    if (filters.gymId && p.gymId !== filters.gymId) return false;
    if (
      q &&
      !p.name.toLowerCase().includes(q) &&
      !p.nameEn.toLowerCase().includes(q) &&
      !p.bio.toLowerCase().includes(q) &&
      !p.bioEn.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  }).slice(0, take);
}

/** Anonymized preview cards — show first name only, no id/email (mirrors /matching/preview). */
export interface PreviewCard {
  firstName: string;
  firstNameEn: string;
  avatar: string;
  level: Level;
  goal: Goal;
  gymName: string | null;
  gymNameEn: string | null;
  schedule: string;
  scheduleEn: string;
  ratingAverage: number | null;
  ratingCount: number;
}

export function previewCards(filters: { goal?: Goal; level?: Level; gymId?: string } = {}, take = 5): PreviewCard[] {
  return searchPartners(filters as SearchFilters, 20).slice(0, take).map((p) => {
    const gym = GYMS.find((g) => g.id === p.gymId);
    return {
      firstName: p.name.split(' ')[0] || 'Користувач',
      firstNameEn: p.nameEn.split(' ')[0] || 'User',
      avatar: p.avatar,
      level: p.level,
      goal: p.goal,
      gymName: gym?.name ?? null,
      gymNameEn: gym?.nameEn ?? null,
      schedule: p.schedule,
      scheduleEn: p.scheduleEn,
      ratingAverage: p.ratingAverage,
      ratingCount: p.ratingCount,
    };
  });
}

// ---- Chat (mirrors Part 3) ----

export const CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    partnerId: 'p2',
    partnerName: 'Дмитро Савченко',
    partnerNameEn: 'Dmytro Savchenko',
    partnerAvatar: 'ДС',
    gymId: 'podil',
    preview: 'Домовились, буду біля стійки о 18:55.',
    previewEn: 'Deal, I will be by the bench rack at 18:55.',
    messages: [
      {
        id: 'm1',
        fromMe: true,
        body: 'Привіт! Встигаєш сьогодні на силову о 19:00?',
        bodyEn: 'Hey! Can you make it for strength today at 19:00?',
        at: '12:10',
        atEn: '12:10',
      },
      {
        id: 'm2',
        fromMe: false,
        body: 'Так, якраз закінчую роботу. Зробимо жим 5×5 та плечі на Подолі.',
        bodyEn: 'Yes, wrapping up work now. Let us do 5x5 bench and shoulders at Podil.',
        at: '12:14',
        atEn: '12:14',
      },
      {
        id: 'm3',
        fromMe: true,
        body: 'Домовились, буду біля стійки о 18:55.',
        bodyEn: 'Deal, I will be by the bench rack at 18:55.',
        at: '12:15',
        atEn: '12:15',
      },
      {
        id: 'm4',
        fromMe: false,
        body: 'Записав у розклад пари. Після підходів внесемо тоннаж у дашборд.',
        bodyEn: 'Added to our pair schedule. We will log the tonnage after sets.',
        at: '12:16',
        atEn: '12:16',
      },
    ],
  },
  {
    id: 'c2',
    partnerId: 'p5',
    partnerName: 'Сергій Мельник',
    partnerNameEn: 'Serhii Melnyk',
    partnerAvatar: 'СМ',
    gymId: 'podil',
    preview: 'Запиши мене на завтра. Почнемо зі спини 4×8 по 90 кг.',
    previewEn: 'Count me in for tomorrow. Starting with back 4x8 at 90 kg.',
    messages: [
      {
        id: 'm1',
        fromMe: true,
        body: 'Сергію, підтверджуємо завтра на 18:00 у Подолі?',
        bodyEn: 'Serhii, are we on for tomorrow at 18:00 at Podil?',
        at: 'вчора',
        atEn: 'yesterday',
      },
      {
        id: 'm2',
        fromMe: false,
        body: 'Запиши мене на завтра. Почнемо зі спини 4×8 по 90 кг.',
        bodyEn: 'Count me in for tomorrow. Starting with back 4x8 at 90 kg.',
        at: 'вчора',
        atEn: 'yesterday',
      },
    ],
  },
  {
    id: 'c3',
    partnerId: 'p7',
    partnerName: 'Іван Петренко',
    partnerNameEn: 'Ivan Petrenko',
    partnerAvatar: 'ІП',
    gymId: 'podil',
    preview: 'Дякую за пораду про програму!',
    previewEn: 'Thanks for the program tip!',
    messages: [
      {
        id: 'm1',
        fromMe: false,
        body: 'Дякую за пораду про програму!',
        bodyEn: 'Thanks for the program tip!',
        at: 'пн',
        atEn: 'Mon',
      },
    ],
  },
];

// ---- Dashboard (mirrors Part 4) ----

export interface DashboardStats {
  workoutsThisWeek: number;
  totalKg: number;
  streakWeeks: number;
  withPartner: number;
}

export const DASHBOARD: DashboardStats = {
  workoutsThisWeek: 4,
  totalKg: 12450,
  streakWeeks: 6,
  withPartner: 3,
};

export type BadgeIconKey = 'award' | 'dumbbell' | 'flame' | 'target' | 'users' | 'star';

export interface Badge {
  slug: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  icon: BadgeIconKey;
  earned: boolean;
}

export const BADGES: Badge[] = [
  {
    slug: 'first_match',
    title: 'Перший крок',
    titleEn: 'First step',
    description: 'Завершіть перше спільне тренування',
    descriptionEn: 'Complete your first paired workout',
    icon: 'award',
    earned: true,
  },
  {
    slug: 'first_workout',
    title: 'Перший підхід',
    titleEn: 'First set',
    description: 'Запишіть перше тренування',
    descriptionEn: 'Log your first workout',
    icon: 'dumbbell',
    earned: true,
  },
  {
    slug: 'streak_4',
    title: 'Стабільність',
    titleEn: 'Consistency',
    description: '4 тижні поспіль з тренуваннями',
    descriptionEn: '4 consecutive weeks of training',
    icon: 'flame',
    earned: true,
  },
  {
    slug: 'tonnage_1k',
    title: 'Тоннаж',
    titleEn: 'Tonnage',
    description: '1000 кг сумарно на одному матчі',
    descriptionEn: '1,000 kg total in a single session',
    icon: 'target',
    earned: true,
  },
  {
    slug: 'verified_pair',
    title: 'Перевірена пара',
    titleEn: 'Verified pair',
    description: '5 тренувань з одним напарником',
    descriptionEn: '5 workouts with the same partner',
    icon: 'star',
    earned: false,
  },
  {
    slug: 'social_3',
    title: 'Амбасадор',
    titleEn: 'Ambassador',
    description: 'Запросіть 3 друзів',
    descriptionEn: 'Invite 3 friends',
    icon: 'users',
    earned: false,
  },
];

export interface WorkoutRow {
  date: string;
  dateEn: string;
  type: string;
  typeEn: string;
  sets: number;
  reps: number;
  weightKg: number;
  kg: number;
}

export const THIS_WEEK: WorkoutRow[] = [
  { date: 'Пн', dateEn: 'Mon', type: 'Груди', typeEn: 'Chest', sets: 5, reps: 5, weightKg: 100, kg: 2500 },
  { date: 'Ср', dateEn: 'Wed', type: 'Спина', typeEn: 'Back', sets: 4, reps: 8, weightKg: 90, kg: 2880 },
  { date: 'Пт', dateEn: 'Fri', type: 'Плечі', typeEn: 'Shoulders', sets: 4, reps: 10, weightKg: 55, kg: 2200 },
  { date: 'Сб', dateEn: 'Sat', type: 'Ноги', typeEn: 'Legs', sets: 5, reps: 5, weightKg: 120, kg: 3000 },
];

// ---- Preserved product routes (from the 3-app monorepo), mock-backed ----

export interface MatchListItem {
  id: string;
  partnerId: string;
  partnerName: string;
  partnerNameEn: string;
  partnerAvatar: string;
  status: 'ACTIVE' | 'ENDED';
  scheduledAt: string | null;
  scheduledAtEn: string | null;
  lastMessage: string;
  lastMessageEn: string;
}

export const MY_PAIRS: MatchListItem[] = [
  {
    id: 'm1',
    partnerId: 'p2',
    partnerName: 'Дмитро Савченко',
    partnerNameEn: 'Dmytro Savchenko',
    partnerAvatar: 'ДС',
    status: 'ACTIVE',
    scheduledAt: 'Сьогодні 19:00',
    scheduledAtEn: 'Today 19:00',
    lastMessage: 'Записав у розклад пари. Після підходів внесемо тоннаж у дашборд.',
    lastMessageEn: 'Added to our pair schedule. We will log the tonnage after sets.',
  },
  {
    id: 'm2',
    partnerId: 'p5',
    partnerName: 'Сергій Мельник',
    partnerNameEn: 'Serhii Melnyk',
    partnerAvatar: 'СМ',
    status: 'ACTIVE',
    scheduledAt: 'Завтра 18:00',
    scheduledAtEn: 'Tomorrow 18:00',
    lastMessage: 'Запиши мене на завтра. Почнемо зі спини 4×8 по 90 кг.',
    lastMessageEn: 'Count me in for tomorrow. Starting with back 4x8 at 90 kg.',
  },
  {
    id: 'm3',
    partnerId: 'p7',
    partnerName: 'Іван Петренко',
    partnerNameEn: 'Ivan Petrenko',
    partnerAvatar: 'ІП',
    status: 'ACTIVE',
    scheduledAt: null,
    scheduledAtEn: null,
    lastMessage: 'Дякую за пораду про програму!',
    lastMessageEn: 'Thanks for the program tip!',
  },
];

export interface IncomingRequest {
  id: string;
  fromName: string;
  fromNameEn: string;
  fromAvatar: string;
  level: Level;
  goal: Goal;
  gymName: string;
  gymNameEn: string;
  at: string;
  atEn: string;
}

export const REQUESTS_INBOX: IncomingRequest[] = [
  {
    id: 'r1',
    fromName: 'Богдан Мороз',
    fromNameEn: 'Bohdan Moroz',
    fromAvatar: 'БМ',
    level: 'ADVANCED',
    goal: 'CUT',
    gymName: 'SportLife Поділ',
    gymNameEn: 'SportLife Podil',
    at: '2 год тому',
    atEn: '2h ago',
  },
  {
    id: 'r2',
    fromName: 'Ірина Вознюк',
    fromNameEn: 'Iryna Vozniuk',
    fromAvatar: 'ІВ',
    level: 'INTERMEDIATE',
    goal: 'GENERAL',
    gymName: 'SportLife Либідська',
    gymNameEn: 'SportLife Lybidska',
    at: '5 год тому',
    atEn: '5h ago',
  },
  {
    id: 'r3',
    fromName: 'Владислав Руденко',
    fromNameEn: 'Vladyslav Rudenko',
    fromAvatar: 'ВР',
    level: 'BEGINNER',
    goal: 'MASS',
    gymName: 'SportLife Поділ',
    gymNameEn: 'SportLife Podil',
    at: 'вчора',
    atEn: 'yesterday',
  },
];

export interface ScheduledSlot {
  id: string;
  day: string;
  dayEn: string;
  time: string;
  partnerName: string;
  partnerNameEn: string;
}

export const SCHEDULE: ScheduledSlot[] = [
  { id: 's1', day: 'Понеділок', dayEn: 'Monday', time: '19:00', partnerName: 'Дмитро Савченко', partnerNameEn: 'Dmytro Savchenko' },
  { id: 's2', day: 'Середа', dayEn: 'Wednesday', time: '18:00', partnerName: 'Сергій Мельник', partnerNameEn: 'Serhii Melnyk' },
  { id: 's3', day: 'Субота', dayEn: 'Saturday', time: '10:00', partnerName: 'Іван Петренко', partnerNameEn: 'Ivan Petrenko' },
];

export const WORKOUT_TYPES = ['Груди', 'Спина', 'Плечі', 'Ноги', 'Руки', 'Кардіо'];
export const WORKOUT_TYPES_EN = ['Chest', 'Back', 'Shoulders', 'Legs', 'Arms', 'Cardio'];
export const GOAL_METRICS = ['WORKOUT_COUNT', 'TOTAL_KG'];

export interface AdminUserRow {
  id: string;
  email: string;
  name: string;
  nameEn: string;
  status: 'ACTIVE' | 'BLOCKED';
  level: Level;
  goal: Goal;
  gymName: string;
  gymNameEn: string;
  reports: number;
}

export const ADMIN_USERS: AdminUserRow[] = [
  { id: 'a1', email: 'toxic@gymbros.dev', name: 'Токсич Токсик', nameEn: 'Toxic User', status: 'BLOCKED', level: 'INTERMEDIATE', goal: 'STRENGTH', gymName: 'SportLife Поділ', gymNameEn: 'SportLife Podil', reports: 3 },
  { id: 'a2', email: 'oleksii@gymbros.dev', name: 'Олексій Коваль', nameEn: 'Oleksii Koval', status: 'ACTIVE', level: 'BEGINNER', goal: 'MASS', gymName: 'SportLife Поділ', gymNameEn: 'SportLife Podil', reports: 0 },
  { id: 'a3', email: 'dmytro@gymbros.dev', name: 'Дмитро Савченко', nameEn: 'Dmytro Savchenko', status: 'ACTIVE', level: 'INTERMEDIATE', goal: 'STRENGTH', gymName: 'SportLife Поділ', gymNameEn: 'SportLife Podil', reports: 0 },
  { id: 'a4', email: 'mariia@gymbros.dev', name: 'Марія Шевченко', nameEn: 'Mariia Shevchenko', status: 'ACTIVE', level: 'BEGINNER', goal: 'CUT', gymName: 'SportLife Поділ', gymNameEn: 'SportLife Podil', reports: 1 },
  { id: 'a5', email: 'andrii@gymbros.dev', name: 'Андрій Ткаченко', nameEn: 'Andrii Tkachenko', status: 'ACTIVE', level: 'ADVANCED', goal: 'ENDURANCE', gymName: 'SportLife Либідська', gymNameEn: 'SportLife Lybidska', reports: 0 },
];

export const ADMIN_LOGIN = { email: 'admin@gymbros.dev', password: 'admin1234' };
