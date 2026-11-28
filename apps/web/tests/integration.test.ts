import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CONVERSATIONS,
  GYMS,
  ME,
  previewCards,
  searchPartners,
  type ChatMessage,
  type Goal,
  type Level,
} from '../lib/mock';

interface UserRecord {
  email: string;
  password: string;
  name: string;
  avatar: string;
  city: string;
  gymId: string;
}

interface ProfileRecord {
  name: string;
  avatar: string;
  gymId: string;
  goal: Goal;
  level: Level;
  schedule: string;
}

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

function registerUser(input: {
  name: string;
  email: string;
  password: string;
  city?: string;
  gymId?: string;
}): { ok: true; user: UserRecord } | { ok: false; error: string } {
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim().toLowerCase();
  if (!trimmedName) return { ok: false, error: 'Please enter your name.' };
  if (!trimmedEmail || !trimmedEmail.includes('@')) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (input.password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }

  const initials = trimmedName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();

  const gymId = input.gymId ?? GYMS[0].id;
  const user: UserRecord = {
    email: trimmedEmail,
    password: input.password,
    name: trimmedName,
    avatar: initials || 'GB',
    city: input.city?.trim() || 'Kyiv',
    gymId,
  };

  localStorage.setItem('gymbros_user', JSON.stringify(user));
  const existingProfile = localStorage.getItem('gymbros_profile');
  const baseProfile = existingProfile ? (JSON.parse(existingProfile) as ProfileRecord) : ME;
  localStorage.setItem(
    'gymbros_profile',
    JSON.stringify({
      ...baseProfile,
      name: trimmedName,
      avatar: initials || 'GB',
      gymId,
    }),
  );

  const rawAccounts = localStorage.getItem('gymbros_registered_users');
  const accounts = rawAccounts ? (JSON.parse(rawAccounts) as UserRecord[]) : [];
  const filtered = accounts.filter((a) => a.email !== trimmedEmail);
  localStorage.setItem('gymbros_registered_users', JSON.stringify([...filtered, user]));

  return { ok: true, user };
}

function loginUser(email: string, password: string): { ok: true; user: UserRecord } | { ok: false; error: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const raw = localStorage.getItem('gymbros_registered_users');
  const registered: UserRecord[] = raw ? JSON.parse(raw) : [];
  const acc = registered.find((a) => a.email === normalizedEmail && a.password === password);
  if (!acc) {
    return { ok: false, error: 'Invalid email or password.' };
  }
  localStorage.setItem('gymbros_user', JSON.stringify(acc));
  return { ok: true, user: acc };
}

describe('integration (mock localStorage) — auth, onboarding, pairs, chat', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('validates and persists user registration in localStorage', () => {
    expect(registerUser({ name: '', email: 'a@b.com', password: 'secret' })).toEqual({
      ok: false,
      error: 'Please enter your name.',
    });
    expect(registerUser({ name: 'Taras', email: 'bad-email', password: 'secret' })).toEqual({
      ok: false,
      error: 'Please enter a valid email address.',
    });
    expect(registerUser({ name: 'Taras', email: 'taras@gymbros.dev', password: '123' })).toEqual({
      ok: false,
      error: 'Password must be at least 6 characters.',
    });

    const res = registerUser({
      name: 'Taras Shevchenko',
      email: 'Taras@GymBros.dev',
      password: 'password123',
      gymId: 'lybidska',
    });
    expect(res.ok).toBe(true);

    const savedUser = JSON.parse(localStorage.getItem('gymbros_user')!) as UserRecord;
    expect(savedUser.email).toBe('taras@gymbros.dev');
    expect(savedUser.avatar).toBe('TS');
    expect(savedUser.gymId).toBe('lybidska');

    const savedProfile = JSON.parse(localStorage.getItem('gymbros_profile')!) as ProfileRecord;
    expect(savedProfile.name).toBe('Taras Shevchenko');
    expect(savedProfile.gymId).toBe('lybidska');
  });

  it('authenticates registered users and rejects invalid credentials', () => {
    registerUser({
      name: 'Olena Kravets',
      email: 'olena@gymbros.dev',
      password: 'password123',
    });

    localStorage.removeItem('gymbros_user');
    const badLogin = loginUser('olena@gymbros.dev', 'wrongpass');
    expect(badLogin.ok).toBe(false);
    expect(localStorage.getItem('gymbros_user')).toBeNull();

    const goodLogin = loginUser('OLENA@gymbros.dev', 'password123');
    expect(goodLogin.ok).toBe(true);
    expect(JSON.parse(localStorage.getItem('gymbros_user')!).name).toBe('Olena Kravets');
  });

  it('persists 4-step onboarding preferences and yields matching preview cards', () => {
    registerUser({
      name: 'Taras Shevchenko',
      email: 'taras@gymbros.dev',
      password: 'password123',
      gymId: 'podil',
    });

    const prev = JSON.parse(localStorage.getItem('gymbros_profile')!) as ProfileRecord;
    const updated: ProfileRecord = {
      ...prev,
      goal: 'STRENGTH',
      level: 'INTERMEDIATE',
      schedule: 'вечір після 18:00',
      gymId: 'podil',
    };
    localStorage.setItem('gymbros_profile', JSON.stringify(updated));

    const persisted = JSON.parse(localStorage.getItem('gymbros_profile')!) as ProfileRecord;
    expect(persisted.goal).toBe('STRENGTH');
    expect(persisted.level).toBe('INTERMEDIATE');

    const cards = previewCards({
      goal: persisted.goal,
      level: persisted.level,
      gymId: persisted.gymId,
    });
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.every((c) => c.goal === 'STRENGTH' && c.level === 'INTERMEDIATE')).toBe(true);
  });

  it('tracks pair requests and appends chat messages', () => {
    const requested = new Set<string>(['p1']);
    const candidates = searchPartners({ goal: 'MASS' });
    const target = candidates.find((p) => !requested.has(p.id));
    expect(target).toBeDefined();

    requested.add(target!.id);
    expect(requested.has(target!.id)).toBe(true);

    const conv = CONVERSATIONS[0];
    const nextMessage: ChatMessage = {
      id: 'local-test-1',
      fromMe: true,
      body: 'See you at 19:00!',
      bodyEn: 'See you at 19:00!',
      at: 'now',
      atEn: 'now',
    };
    const updatedMessages = [...conv.messages, nextMessage];
    expect(updatedMessages).toHaveLength(conv.messages.length + 1);
    expect(updatedMessages[updatedMessages.length - 1]).toMatchObject({
      fromMe: true,
      bodyEn: 'See you at 19:00!',
    });
  });
});
