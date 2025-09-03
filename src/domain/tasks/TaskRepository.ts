import { StorageService } from "@/lib/storage";
import { Task } from "./task";

export class TaskRepository {
  private storageKey = "tasks";
  private storage: StorageService;

  constructor() {
    this.storage = new StorageService();
  }

  public list(): Task[] {
    return this.storage.getItems(this.storageKey) || [];
  }

  public add(task: Task): void {
    this.storage.setItem(this.storageKey, task);
  }

  public remove(task: Task): void {
    this.storage.removeItem(this.storageKey, task);
  }

  public clear(): void {
    this.storage.clear(this.storageKey);
  }

}
