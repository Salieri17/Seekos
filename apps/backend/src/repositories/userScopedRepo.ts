import { getUserCollection } from "../storage/memoryStore";
import { generateId } from "../utils/id";

export class UserScopedRepo<T extends { id: string; userId: string }> {
  constructor(private store: Map<string, T[]>, private idPrefix: string) {}

  list(userId: string) {
    return getUserCollection(this.store, userId);
  }

  get(userId: string, id: string) {
    return this.list(userId).find((item) => item.id === id) ?? null;
  }

  create(userId: string, data: Omit<T, "id" | "userId">) {
    const record = {
      ...data,
      id: generateId(this.idPrefix),
      userId
    } as T;

    this.list(userId).push(record);
    return record;
  }

  update(userId: string, id: string, data: Partial<Omit<T, "id" | "userId">>) {
    const items = this.list(userId);
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      return null;
    }

    items[index] = { ...items[index], ...data };
    return items[index];
  }

  remove(userId: string, id: string) {
    const items = this.list(userId);
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      return false;
    }

    items.splice(index, 1);
    return true;
  }
}
