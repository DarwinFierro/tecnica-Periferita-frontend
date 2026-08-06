import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Status, Task } from '../../models/task.model';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-task-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-table.component.html'
})
export class TaskTableComponent {
  @Input() tasks: Task[] = [];
  @Input() statuses: Status[] = [];
  @Input() loading = false;
  @Input() errorMessage: string | null = null;

  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<Task>();

  constructor(private alertService: AlertService) {}

  getStatusName(statusId: number): string {
    return this.statuses.find((s) => s.id === statusId)?.name ?? String(statusId);
  }

  onDeleteClick(task: Task): void {
    this.alertService
      .confirm(`Vas a eliminar la tarea "${task.title}". Esta acción no se puede deshacer.`, '¿Eliminar tarea?')
      .then((confirmed) => {
        if (confirmed) {
          this.delete.emit(task);
        }
      });
  }
}
