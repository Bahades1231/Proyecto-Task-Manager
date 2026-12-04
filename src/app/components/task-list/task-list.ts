import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task';
import { TaskFilter } from '../../models/task';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})

export class TaskList {
  private taskService = inject(TaskService);
  private themeService = inject(ThemeService);

  tasks = this.taskService.filteredTasks;
  filter = this.taskService.filter;
  pendingCount = this.taskService.pendingCount;
  darkMode = this.themeService.darkMode;
  completedCount = this.taskService.completedCount;
  newTitle = signal('');
  editingId = signal<number | null>(null);
  editTitle = signal('');


  filters: { value: TaskFilter; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'pending', label: 'Pendientes' },
    { value: 'completed', label: 'Completadas' },
  ];

  setFilter(filter: TaskFilter) {
    this.taskService.setFilter(filter);
  }


  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.newTitle.set(input.value);
  }

  addTask() {
    if (!this.newTitle().trim()) return;
    this.taskService.addTask(this.newTitle());
    this.newTitle.set('');
  }

  toggleTask(id: number) {
    this.taskService.toggleTask(id);
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
  }

  clearCompleted() {
    this.taskService.clearCompleted();
  }

  startEdit(id: number, currentTitle: string) {
    this.editingId.set(id);
    this.editTitle.set(currentTitle);
  }

  onEditInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.editTitle.set(input.value);
  }

  saveEdit() {
    const id = this.editingId();
    if (id === null) return;
    this.taskService.updateTask(id, this.editTitle());
    this.cancelEdit();
  }

  cancelEdit() {
    this.editingId.set(null);
    this.editTitle.set('');
  }

  toggleTheme() {
    this.themeService.toggle();
  }
}