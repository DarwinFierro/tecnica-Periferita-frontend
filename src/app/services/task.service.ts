import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { ApiResponse, CreateTaskDto, Task, UpdateTaskDto } from '../models/task.model';
import { mapHttpError } from '../utils/http-error.util';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly apiUrl = `${environment.apiUrl}/tasks`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Task[]> {
    return this.http.get<ApiResponse<Task[]>>(this.apiUrl).pipe(
      map((response) => response.data),
      catchError((error: HttpErrorResponse) => mapHttpError(error))
    );
  }

  getById(id: number): Observable<Task> {
    return this.http.get<ApiResponse<Task>>(`${this.apiUrl}/${id}`).pipe(
      map((response) => response.data),
      catchError((error: HttpErrorResponse) => mapHttpError(error))
    );
  }

  create(dto: CreateTaskDto): Observable<Task> {
    return this.http.post<ApiResponse<Task>>(this.apiUrl, dto).pipe(
      map((response) => response.data),
      catchError((error: HttpErrorResponse) => mapHttpError(error))
    );
  }

  update(id: number, dto: UpdateTaskDto): Observable<Task> {
    return this.http.put<ApiResponse<Task>>(`${this.apiUrl}/${id}`, dto).pipe(
      map((response) => response.data),
      catchError((error: HttpErrorResponse) => mapHttpError(error))
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/${id}`).pipe(
      map(() => undefined),
      catchError((error: HttpErrorResponse) => mapHttpError(error))
    );
  }
}
