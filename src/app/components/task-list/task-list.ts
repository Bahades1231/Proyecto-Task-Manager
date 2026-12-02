import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task';
import { TaskFilter } from '../../models/task';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})

export class TaskList{
  private taskService = inject(TaskService);

  tasks = this.taskService.filteredTasks;
  filter = this.taskService.filter;
  pendingCount = this.taskService.pendingCount;
  completedCount = this.taskService.completedCount;

  filters: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'completed', label: 'Completadas' },
];

setFilter(filter: TaskFilter) {
  this.taskService.setFilter(filter);
}

  newTitle = signal('');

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
}