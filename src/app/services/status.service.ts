import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { ApiResponse, Status } from '../models/task.model';
import { mapHttpError } from '../utils/http-error.util';

@Injectable({
  providedIn: 'root'
})
export class StatusService {
  private readonly apiUrl = `${environment.apiUrl}/status`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Status[]> {
    return this.http.get<ApiResponse<Status[]>>(this.apiUrl).pipe(
      map((response) => response.data),
      catchError((error: HttpErrorResponse) => mapHttpError(error))
    );
  }
}
