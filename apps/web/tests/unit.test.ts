import { describe, expect, it } from 'vitest';
import {
  ADMIN_LOGIN,
  ADMIN_USERS,
  BADGES,
  CONVERSATIONS,
  DASHBOARD,
  GOAL_LABEL,
  GOAL_LABEL_EN,
  GOAL_METRICS,
  GYMS,
  LEVEL_LABEL,
  LEVEL_LABEL_EN,
  ME,
  MY_PAIRS,
  PARTNERS,
  REQUESTS_INBOX,
  SCHEDULE,
  THIS_WEEK,
  WORKOUT_TYPES,
  WORKOUT_TYPES_EN,
  getGoalLabel,
  getGymName,
  getLevelLabel,
  previewCards,
  searchPartners,
  type Goal,
  type Level,
} from '../lib/mock';
import { I18nProvider, useI18n, type Locale } from '../lib/i18n';

describe('lib/mock.ts — partner data integrity', () => {
  it('contains 12 valid partners with unique IDs and valid gym references', () => {
    expect(PARTNERS).toHaveLength(12);
    const ids = new Set(PARTNERS.map((p) => p.id));
    expect(ids.size).toBe(12);

    const gymIds = new Set(GYMS.map((g) => g.id));
    for (const partner of PARTNERS) {
      expect(partner.name.trim().length).toBeGreaterThan(0);
      expect(partner.nameEn.trim().length).toBeGreaterThan(0);
      expect(partner.bio.trim().length).toBeGreaterThan(0);
      expect(partner.bioEn.trim().length).toBeGreaterThan(0);
      expect(gymIds.has(partner.gymId)).toBe(true);
      expect(partner.ratingCount).toBeGreaterThan(0);
      expect(partner.ratingAverage).not.toBeNull();
      expect(partner.ratingAverage!).toBeGreaterThanOrEqual(3.5);
      expect(partner.ratingAverage!).toBeLessThanOrEqual(5.0);
    }
  });

  it('defines ME profile with valid gym, goal, and level', () => {
    expect(ME.id).toBe('me');
    expect(GYMS.some((g) => g.id === ME.gymId)).toBe(true);
    expect(Object.keys(GOAL_LABEL)).toContain(ME.goal);
    expect(Object.keys(LEVEL_LABEL)).toContain(ME.level);
  });
});

describe('lib/mock.ts — goal/level/gym/query filtering', () => {
  it('filters partners by goal', () => {
    const strength = searchPartners({ goal: 'STRENGTH' });
    expect(strength.length).toBeGreaterThan(0);
    expect(strength.every((p) => p.goal === 'STRENGTH')).toBe(true);
  });

  it('filters partners by level', () => {
    const advanced = searchPartners({ level: 'ADVANCED' });
    expect(advanced.length).toBeGreaterThan(0);
    expect(advanced.every((p) => p.level === 'ADVANCED')).toBe(true);
  });

  it('filters partners by gymId', () => {
    const lybidska = searchPartners({ gymId: 'lybidska' });
    expect(lybidska.length).toBe(4);
    expect(lybidska.every((p) => p.gymId === 'lybidska')).toBe(true);
  });

  it('filters partners by English or Ukrainian query and respects take limit', () => {
    const byEn = searchPartners({ query: 'Powerlifting' });
    expect(byEn.map((p) => p.id)).toEqual(['p4']);

    const byUk = searchPartners({ query: 'Пауерліфтинг' });
    expect(byUk.map((p) => p.id)).toEqual(['p4']);

    const limited = searchPartners({}, 5);
    expect(limited).toHaveLength(5);
  });

  it('returns anonymized preview cards without exposing partner IDs', () => {
    const cards = previewCards({ gymId: 'podil' }, 3);
    expect(cards).toHaveLength(3);
    for (const card of cards) {
      expect(card.firstName).not.toContain(' ');
      expect(card.firstNameEn).not.toContain(' ');
      expect(card.gymName).toBe('SportLife Поділ');
      expect(card.gymNameEn).toBe('SportLife Podil');
      expect('id' in card).toBe(false);
    }
  });
});

describe('lib/mock.ts — schedule, chat, and dashboard data', () => {
  it('has consistent dashboard stats, badges, and weekly workouts', () => {
    expect(DASHBOARD.workoutsThisWeek).toBe(THIS_WEEK.length);
    expect(DASHBOARD.totalKg).toBeGreaterThan(0);
    expect(DASHBOARD.streakWeeks).toBeGreaterThan(0);
    expect(DASHBOARD.withPartner).toBeGreaterThan(0);

    expect(BADGES.length).toBeGreaterThanOrEqual(6);
    for (const badge of BADGES) {
      expect(badge.slug).toBeTruthy();
      expect(badge.title).toBeTruthy();
      expect(badge.titleEn).toBeTruthy();
      expect(badge.description).toBeTruthy();
      expect(badge.descriptionEn).toBeTruthy();
    }

    for (const row of THIS_WEEK) {
      expect(row.kg).toBe(row.sets * row.reps * row.weightKg);
      expect(row.type).toBeTruthy();
      expect(row.typeEn).toBeTruthy();
    }
  });

  it('has valid schedule, pairs, inbox requests, conversations, and admin data', () => {
    expect(SCHEDULE.length).toBeGreaterThanOrEqual(3);
    expect(MY_PAIRS.length).toBeGreaterThanOrEqual(3);
    expect(REQUESTS_INBOX.length).toBeGreaterThanOrEqual(3);
    expect(CONVERSATIONS.length).toBeGreaterThanOrEqual(3);
    expect(ADMIN_USERS.length).toBeGreaterThanOrEqual(5);
    expect(ADMIN_LOGIN.email).toContain('@');
    expect(ADMIN_LOGIN.password.length).toBeGreaterThanOrEqual(6);
    expect(WORKOUT_TYPES.length).toBe(WORKOUT_TYPES_EN.length);
    expect(GOAL_METRICS).toEqual(['WORKOUT_COUNT', 'TOTAL_KG']);
  });
});

describe('lib/i18n.tsx & locale helpers — EN default and UK completeness', () => {
  it('exports I18nProvider and useI18n', () => {
    expect(typeof I18nProvider).toBe('function');
    expect(typeof useI18n).toBe('function');
  });

  it('resolves all level, goal, and gym labels in both en and uk', () => {
    const locales: Locale[] = ['en', 'uk'];
    const levels: Level[] = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];
    const goals: Goal[] = ['MASS', 'CUT', 'STRENGTH', 'ENDURANCE', 'GENERAL'];

    for (const locale of locales) {
      for (const level of levels) {
        const label = getLevelLabel(level, locale);
        expect(label).toBe(locale === 'uk' ? LEVEL_LABEL[level] : LEVEL_LABEL_EN[level]);
        expect(label.trim().length).toBeGreaterThan(0);
      }
      for (const goal of goals) {
        const label = getGoalLabel(goal, locale);
        expect(label).toBe(locale === 'uk' ? GOAL_LABEL[goal] : GOAL_LABEL_EN[goal]);
        expect(label.trim().length).toBeGreaterThan(0);
      }
      for (const gym of GYMS) {
        const name = getGymName(gym.id, locale);
        expect(name).toBe(locale === 'uk' ? gym.name : gym.nameEn);
        expect(name.trim().length).toBeGreaterThan(0);
      }
      expect(getGymName('non-existent', locale)).toBe('');
    }
  });

  it('ensures every partner, conversation, pair, and request has both EN and UK copy', () => {
    for (const p of PARTNERS) {
      expect(p.name).not.toBe(p.nameEn);
      expect(p.schedule).not.toBe(p.scheduleEn);
      expect(p.bio).not.toBe(p.bioEn);
    }
    for (const c of CONVERSATIONS) {
      expect(c.partnerName).toBeTruthy();
      expect(c.partnerNameEn).toBeTruthy();
      expect(c.preview).toBeTruthy();
      expect(c.previewEn).toBeTruthy();
      for (const m of c.messages) {
        expect(m.body).toBeTruthy();
        expect(m.bodyEn).toBeTruthy();
      }
    }
  });
});
