import { User, CalendarEvent, NewsItem, MediaPost, WeatherSnapshot, JournalEntry } from "@seekos/shared";

type StoredUser = User & { password: string };

const users = new Map<string, StoredUser>();
const tokens = new Map<string, string>();

const calendarStore = new Map<string, CalendarEvent[]>();
const newsStore = new Map<string, NewsItem[]>();
const communityStore = new Map<string, MediaPost[]>();
const weatherStore = new Map<string, WeatherSnapshot[]>();
const journalStore = new Map<string, JournalEntry[]>();

export function createUser(user: StoredUser) {
  users.set(user.id, user);
}

export function findUserByEmail(email: string) {
  for (const user of users.values()) {
    if (user.email === email) {
      return user;
    }
  }
  return null;
}

export function getUserById(id: string) {
  return users.get(id) ?? null;
}

export function createToken(userId: string) {
  const token = `${userId}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  tokens.set(token, userId);
  return token;
}

export function revokeToken(token: string) {
  tokens.delete(token);
}

export function getUserByToken(token: string) {
  const userId = tokens.get(token);
  if (!userId) {
    return null;
  }
  return getUserById(userId);
}

function ensureCollection<T>(store: Map<string, T[]>, userId: string) {
  if (!store.has(userId)) {
    store.set(userId, []);
  }
  return store.get(userId) as T[];
}

export const stores = {
  calendar: calendarStore,
  news: newsStore,
  community: communityStore,
  weather: weatherStore,
  journal: journalStore
};

export function getUserCollection<T>(store: Map<string, T[]>, userId: string) {
  return ensureCollection(store, userId);
}
