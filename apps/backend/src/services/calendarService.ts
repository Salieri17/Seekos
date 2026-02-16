import { CalendarEvent } from "@seekos/shared";
import { UserScopedRepo } from "../repositories/userScopedRepo";
import { stores } from "../storage/memoryStore";

const repo = new UserScopedRepo<CalendarEvent>(stores.calendar, "event");

export function listEvents(userId: string) {
  return repo.list(userId);
}

export function getEvent(userId: string, id: string) {
  return repo.get(userId, id);
}

export function createEvent(userId: string, data: Omit<CalendarEvent, "id" | "userId">) {
  return repo.create(userId, data);
}

export function updateEvent(userId: string, id: string, data: Partial<Omit<CalendarEvent, "id" | "userId">>) {
  return repo.update(userId, id, data);
}

export function deleteEvent(userId: string, id: string) {
  return repo.remove(userId, id);
}
