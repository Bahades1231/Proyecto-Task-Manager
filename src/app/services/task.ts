import { Injectable, computed, signal } from '@angular/core';
import { Task, TaskFilter } from '../models/task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks = signal<Task[]>([]);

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

  readonly pendingCount = computed(
    () => this.tasks().filter(t => !t.completed).length
  );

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

  deleteTask(id: number): void {
    this.tasks.update(current => current.filter(t => t.id !== id));
  }

  setFilter(filter: TaskFilter): void {
    this.filter.set(filter);
  }
}