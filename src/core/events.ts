import { Task } from "@/domain/tasks/task";

export const EVENTS = {
  TASK_CREATED: "task:created",
  TASK_UPDATED: "task:updated",
  TASK_DELETED: "task:deleted",
} as const;

export const bus =
  typeof window !== "undefined" ? new EventTarget() : undefined;

export function emitTaskCreated(task: Task) {
  bus?.dispatchEvent(new CustomEvent(EVENTS.TASK_CREATED, { detail: task }));
}

export function onTaskCreated(handler: (task: Task) => void) {
  if (!bus) return () => {};
  const listener = (e: Event) => handler((e as CustomEvent<Task>).detail);
  bus.addEventListener(EVENTS.TASK_CREATED, listener);
  return () => bus.removeEventListener(EVENTS.TASK_CREATED, listener);
}
