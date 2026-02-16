import { JournalEntry } from "@seekos/shared";
import { UserScopedRepo } from "../repositories/userScopedRepo";
import { stores } from "../storage/memoryStore";

const repo = new UserScopedRepo<JournalEntry>(stores.journal, "journal");

export function listEntries(userId: string) {
  return repo.list(userId);
}

export function getEntry(userId: string, id: string) {
  return repo.get(userId, id);
}

export function createEntry(userId: string, data: Omit<JournalEntry, "id" | "userId">) {
  return repo.create(userId, data);
}

export function updateEntry(userId: string, id: string, data: Partial<Omit<JournalEntry, "id" | "userId">>) {
  return repo.update(userId, id, data);
}

export function deleteEntry(userId: string, id: string) {
  return repo.remove(userId, id);
}
