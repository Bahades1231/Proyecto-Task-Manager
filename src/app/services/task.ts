import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks = signal<Task[]>([]);

  readonly allTasks = this.tasks.asReadonly();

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
}