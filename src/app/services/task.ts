import { Injectable, computed, effect, signal } from '@angular/core';
import { Task, TaskFilter } from '../models/task';

const STORAGE_KEY = 'tasks';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks = signal<Task[]>(this.loadFromStorage());

  readonly allTasks = this.tasks.asReadonly();
  readonly filter = signal<TaskFilter>('all');

  readonly filteredTasks = computed(() => {
    const current = this.tasks();
    switch (this.filter()) {
      case 'pending':
        return current.filter(t => !t.completed);
      case 'completed':
        return current.filter(t => t.completed);
      default:
        return current;
    }
  });

  readonly completedCount = computed(
  () => this.tasks().filter(t => t.completed).length
  );

  readonly pendingCount = computed(
    () => this.tasks().filter(t => !t.completed).length
  );

  constructor() {
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks()));
    });
  }

  private loadFromStorage(): Task[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  addTask(title: string): void {
    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
      createdAt: new Date(),
    };
    this.tasks.update(current => [...current, newTask]);
  }

  toggleTask(id: number): void {
    this.tasks.update(current =>
      current.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  updateTask(id: number, title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;

   this.tasks.update(current =>
      current.map(t => (t.id === id ? { ...t, title: trimmed } : t))
    );
  }

  deleteTask(id: number): void {
    this.tasks.update(current => current.filter(t => t.id !== id));
  }

  setFilter(filter: TaskFilter): void {
    this.filter.set(filter);
  }

  clearCompleted(): void {
  this.tasks.update(current => current.filter(t => !t.completed));
  }
}