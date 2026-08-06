import { Component, OnInit, ViewChild } from '@angular/core';

import { TaskService } from '../../services/task.service';
import { StatusService } from '../../services/status.service';
import { AlertService } from '../../services/alert.service';
import { Status, Task } from '../../models/task.model';
import { TaskTableComponent } from '../task-table/task-table.component';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskTableComponent, TaskFormComponent],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  @ViewChild(TaskFormComponent) taskForm!: TaskFormComponent;

  tasks: Task[] = [];
  statuses: Status[] = [];
  loading = false;
  errorMessage: string | null = null;

  constructor(
    private taskService: TaskService,
    private statusService: StatusService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.loadTasks();
    this.loadStatuses();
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

  loadStatuses(): void {
    this.statusService.getAll().subscribe({
      next: (statuses) => {
        this.statuses = statuses;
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

    this.tasks = index === -1 ? [task, ...this.tasks] : this.tasks.map((t, i) => (i === index ? task : t));
  }

  onDeleteTask(task: Task): void {
    this.taskService.delete(task.id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((t) => t.id !== task.id);
        this.alertService.success('Tarea eliminada correctamente.');
      },
      error: (error: Error) => {
        this.alertService.error(error.message);
      }
    });
  }
}
