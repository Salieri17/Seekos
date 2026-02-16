import { WeatherSnapshot } from "@seekos/shared";
import { UserScopedRepo } from "../repositories/userScopedRepo";
import { stores } from "../storage/memoryStore";

const repo = new UserScopedRepo<WeatherSnapshot>(stores.weather, "weather");

export function listSnapshots(userId: string) {
  return repo.list(userId);
}

export function createSnapshot(userId: string, data: Omit<WeatherSnapshot, "id" | "userId">) {
  return repo.create(userId, data);
}

export function calculateVisibilityIndex(lat: number, lon: number) {
  const base = Math.abs(Math.sin(lat) + Math.cos(lon));
  const normalized = Math.min(1, Math.max(0, base / 2));
  return Math.round(normalized * 100);
}
