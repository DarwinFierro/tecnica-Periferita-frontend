import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Modal } from 'bootstrap';

import { TaskService } from '../../services/task.service';
import { StatusService } from '../../services/status.service';
import { AlertService } from '../../services/alert.service';
import { Status, Task } from '../../models/task.model';

type FormMode = 'create' | 'edit';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html'
})
export class TaskFormComponent implements OnInit {
  @Output() saved = new EventEmitter<Task>();
  @ViewChild('modalRef') modalRef!: ElementRef<HTMLDivElement>;

  mode: FormMode = 'create';
  private editingTaskId: number | null = null;

  statusOptions: Status[] = [];
  statusLoadError: string | null = null;

  submitting = false;

  form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.maxLength(500)]],
    status: [null as number | null, [Validators.required]]
  });

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private statusService: StatusService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.statusService.getAll().subscribe({
      next: (statuses) => {
        this.statusOptions = statuses;
        if (this.mode === 'create') {
          this.form.patchValue({ status: statuses[0]?.id ?? null });
        }
      },
      error: (error: Error) => {
        this.statusLoadError = error.message;
      }
    });
  }

  get title() {
    return this.form.controls.title;
  }

  get description() {
    return this.form.controls.description;
  }

  get status() {
    return this.form.controls.status;
  }

  /** Abre el modal en modo creación, con el formulario limpio. */
  openForCreate(): void {
    this.mode = 'create';
    this.editingTaskId = null;
    this.resetForm();
  }

  /** Abre el modal en modo edición, precargando los datos de la tarea. */
  openForEdit(task: Task): void {
    this.mode = 'edit';
    this.editingTaskId = task.id;
    this.form.reset({
      title: task.title,
      description: task.description ?? '',
      status: task.status
    });
    this.showModal();
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.mode === 'edit') {
      this.alertService
        .confirm('¿Deseas guardar los cambios realizados en esta tarea?', 'Confirmar edición')
        .then((confirmed) => {
          if (confirmed) {
            this.submit();
          }
        });
      return;
    }

    this.submit();
  }

  private submit(): void {
    this.submitting = true;

    const { title, description, status } = this.form.getRawValue();
    const dto = {
      title: title!.trim(),
      description: description?.trim() || undefined,
      status: status!
    };
    const isEdit = this.mode === 'edit' && this.editingTaskId !== null;

    const request$ = isEdit
      ? this.taskService.update(this.editingTaskId!, dto)
      : this.taskService.create(dto);

    request$.subscribe({
      next: (task) => {
        this.saved.emit(task);
        this.submitting = false;
        this.alertService.success(isEdit ? 'Tarea actualizada correctamente.' : 'Tarea creada correctamente.');
        this.openForCreate();
        this.closeModal();
      },
      error: (error: Error) => {
        this.submitting = false;
        this.alertService.error(error.message);
      }
    });
  }

  private resetForm(): void {
    this.form.reset({ title: '', description: '', status: this.statusOptions[0]?.id ?? null });
  }

  private showModal(): void {
    Modal.getOrCreateInstance(this.modalRef.nativeElement).show();
  }

  private closeModal(): void {
    Modal.getOrCreateInstance(this.modalRef.nativeElement).hide();
  }
}
