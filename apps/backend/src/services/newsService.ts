import { NewsItem } from "@seekos/shared";
import { UserScopedRepo } from "../repositories/userScopedRepo";
import { stores } from "../storage/memoryStore";

const repo = new UserScopedRepo<NewsItem>(stores.news, "news");

export function listNews(userId: string) {
  return repo.list(userId);
}

export function getNewsItem(userId: string, id: string) {
  return repo.get(userId, id);
}

export function createNewsItem(userId: string, data: Omit<NewsItem, "id" | "userId">) {
  return repo.create(userId, data);
}

export function updateNewsItem(userId: string, id: string, data: Partial<Omit<NewsItem, "id" | "userId">>) {
  return repo.update(userId, id, data);
}

export function deleteNewsItem(userId: string, id: string) {
  return repo.remove(userId, id);
}
