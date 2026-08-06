import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { ApiResponse, CreateTaskDto, Task, UpdateTaskDto } from '../models/task.model';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.apiUrl}/tasks`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe crearse', () => {
    expect(service).toBeTruthy();
  });

  it('getAll() debe retornar la lista de tareas cuando la petición es exitosa', () => {
    const mockTasks: Task[] = [
      {
        id: 1,
        title: 'Tarea de prueba',
        description: null,
        status: 1,
        createdAt: '2026-08-05T10:00:00.000Z',
        updatedAt: '2026-08-05T10:00:00.000Z'
      }
    ];
    const mockResponse: ApiResponse<Task[]> = {
      success: true,
      message: 'Operación exitosa',
      data: mockTasks
    };

    service.getAll().subscribe((tasks) => {
      expect(tasks).toEqual(mockTasks);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('getAll() debe mapear un error 404 a un mensaje descriptivo', () => {
    service.getAll().subscribe({
      next: () => fail('se esperaba un error'),
      error: (error: Error) => {
        expect(error.message).toBe('El recurso solicitado no existe.');
      }
    });

    const req = httpMock.expectOne(apiUrl);
    req.flush({ success: false, message: 'No encontrado' }, { status: 404, statusText: 'Not Found' });
  });

  it('getAll() debe mapear un error 500 a un mensaje descriptivo', () => {
    service.getAll().subscribe({
      next: () => fail('se esperaba un error'),
      error: (error: Error) => {
        expect(error.message).toBe('Error interno del servidor. Intenta más tarde.');
      }
    });

    const req = httpMock.expectOne(apiUrl);
    req.flush(
      { success: false, message: 'Error del servidor' },
      { status: 500, statusText: 'Internal Server Error' }
    );
  });

  it('getAll() debe mapear un error de red/timeout (status 0) a un mensaje descriptivo', () => {
    service.getAll().subscribe({
      next: () => fail('se esperaba un error'),
      error: (error: Error) => {
        expect(error.message).toBe('No se pudo conectar con el servidor. Verifica tu conexión.');
      }
    });

    const req = httpMock.expectOne(apiUrl);
    req.error(new ProgressEvent('timeout'), { status: 0, statusText: 'Unknown Error' });
  });

  it('getById() debe retornar la tarea cuando la petición es exitosa', () => {
    const mockTask: Task = {
      id: 1,
      title: 'Tarea de prueba',
      description: null,
      status: 1,
      createdAt: '2026-08-05T10:00:00.000Z',
      updatedAt: '2026-08-05T10:00:00.000Z'
    };
    const mockResponse: ApiResponse<Task> = {
      success: true,
      message: 'Operación exitosa',
      data: mockTask
    };

    service.getById(1).subscribe((task) => {
      expect(task).toEqual(mockTask);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('getById() debe mapear un error 404 a un mensaje descriptivo', () => {
    service.getById(999).subscribe({
      next: () => fail('se esperaba un error'),
      error: (error: Error) => {
        expect(error.message).toBe('El recurso solicitado no existe.');
      }
    });

    const req = httpMock.expectOne(`${apiUrl}/999`);
    req.flush(
      { success: false, message: 'Tarea no encontrada' },
      { status: 404, statusText: 'Not Found' }
    );
  });

  it('getById() debe mapear un error 500 a un mensaje descriptivo', () => {
    service.getById(1).subscribe({
      next: () => fail('se esperaba un error'),
      error: (error: Error) => {
        expect(error.message).toBe('Error interno del servidor. Intenta más tarde.');
      }
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    req.flush(
      { success: false, message: 'Error del servidor' },
      { status: 500, statusText: 'Internal Server Error' }
    );
  });

  it('create() debe enviar el DTO por POST y retornar la tarea creada', () => {
    const dto: CreateTaskDto = { title: 'Nueva tarea', status: 1 };
    const mockTask: Task = {
      id: 5,
      title: 'Nueva tarea',
      description: null,
      status: 1,
      createdAt: '2026-08-05T10:00:00.000Z',
      updatedAt: '2026-08-05T10:00:00.000Z'
    };
    const mockResponse: ApiResponse<Task> = {
      success: true,
      message: 'Operación exitosa',
      data: mockTask
    };

    service.create(dto).subscribe((task) => {
      expect(task).toEqual(mockTask);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(dto);
    req.flush(mockResponse);
  });

  it('create() debe mapear un error 400 al mensaje descriptivo del backend', () => {
    const dto: CreateTaskDto = { title: '', status: 1 };

    service.create(dto).subscribe({
      next: () => fail('se esperaba un error'),
      error: (error: Error) => {
        expect(error.message).toBe('El campo title es obligatorio y debe tener entre 1 y 100 caracteres');
      }
    });

    const req = httpMock.expectOne(apiUrl);
    req.flush(
      { success: false, message: 'El campo title es obligatorio y debe tener entre 1 y 100 caracteres' },
      { status: 400, statusText: 'Bad Request' }
    );
  });

  it('update() debe enviar el DTO por PUT y retornar la tarea actualizada', () => {
    const dto: UpdateTaskDto = { title: 'Tarea editada', status: 2 };
    const mockTask: Task = {
      id: 5,
      title: 'Tarea editada',
      description: null,
      status: 2,
      createdAt: '2026-08-05T10:00:00.000Z',
      updatedAt: '2026-08-05T11:00:00.000Z'
    };
    const mockResponse: ApiResponse<Task> = {
      success: true,
      message: 'Operación exitosa',
      data: mockTask
    };

    service.update(5, dto).subscribe((task) => {
      expect(task).toEqual(mockTask);
    });

    const req = httpMock.expectOne(`${apiUrl}/5`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(dto);
    req.flush(mockResponse);
  });

  it('update() debe mapear un error 404 a un mensaje descriptivo', () => {
    const dto: UpdateTaskDto = { title: 'Tarea editada', status: 2 };

    service.update(999, dto).subscribe({
      next: () => fail('se esperaba un error'),
      error: (error: Error) => {
        expect(error.message).toBe('El recurso solicitado no existe.');
      }
    });

    const req = httpMock.expectOne(`${apiUrl}/999`);
    req.flush(
      { success: false, message: 'Tarea no encontrada' },
      { status: 404, statusText: 'Not Found' }
    );
  });

  it('delete() debe enviar una petición DELETE al recurso indicado', () => {
    service.delete(5).subscribe((result) => {
      expect(result).toBeUndefined();
    });

    const req = httpMock.expectOne(`${apiUrl}/5`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ success: true, message: 'Operación exitosa', data: null });
  });

  it('delete() debe mapear un error 404 a un mensaje descriptivo', () => {
    service.delete(999).subscribe({
      next: () => fail('se esperaba un error'),
      error: (error: Error) => {
        expect(error.message).toBe('El recurso solicitado no existe.');
      }
    });

    const req = httpMock.expectOne(`${apiUrl}/999`);
    req.flush(
      { success: false, message: 'Tarea no encontrada' },
      { status: 404, statusText: 'Not Found' }
    );
  });
});
