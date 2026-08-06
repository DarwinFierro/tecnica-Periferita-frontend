import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { ApiResponse, Status } from '../models/task.model';
import { StatusService } from './status.service';

describe('StatusService', () => {
  let service: StatusService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.apiUrl}/status`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(StatusService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe crearse', () => {
    expect(service).toBeTruthy();
  });

  it('getAll() debe retornar la lista de statuses cuando la petición es exitosa', () => {
    const mockStatuses: Status[] = [
      { id: 1, name: 'pending' },
      { id: 2, name: 'in_progress' },
      { id: 3, name: 'done' }
    ];
    const mockResponse: ApiResponse<Status[]> = {
      success: true,
      message: 'Operación exitosa',
      data: mockStatuses
    };

    service.getAll().subscribe((statuses) => {
      expect(statuses).toEqual(mockStatuses);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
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
});
