import { Component, OnInit, ViewChild } from '@angular/core';

import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TaskTableComponent } from '../task-table/task-table.component';
import { TaskFormComponent } from '../task-form/task-form.component';

const SUCCESS_MESSAGE_DURATION_MS = 4000;

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskTableComponent, TaskFormComponent],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  @ViewChild(TaskFormComponent) taskForm!: TaskFormComponent;

  tasks: Task[] = [];
  loading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.errorMessage = null;

    this.taskService.getAll().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.loading = false;
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  onNewTaskClick(): void {
    this.taskForm.openForCreate();
  }

  onEditTask(task: Task): void {
    this.taskForm.openForEdit(task);
  }

  onTaskSaved(task: Task): void {
    const index = this.tasks.findIndex((t) => t.id === task.id);
    const isNew = index === -1;

    this.tasks = isNew ? [task, ...this.tasks] : this.tasks.map((t, i) => (i === index ? task : t));

    this.showSuccessMessage(isNew ? 'Tarea creada correctamente.' : 'Tarea actualizada correctamente.');
  }

  private showSuccessMessage(message: string): void {
    this.successMessage = message;
    setTimeout(() => {
      this.successMessage = null;
    }, SUCCESS_MESSAGE_DURATION_MS);
  }
}
