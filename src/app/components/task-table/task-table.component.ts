import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-table.component.html'
})
export class TaskTableComponent {
  @Input() tasks: Task[] = [];
  @Input() loading = false;
  @Input() errorMessage: string | null = null;

  @Output() edit = new EventEmitter<Task>();
}
