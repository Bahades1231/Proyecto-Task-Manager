import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})

export class TaskList{
  private taskService = inject(TaskService);

  tasks = this.taskService.allTasks;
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
}