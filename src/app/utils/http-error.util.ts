import { HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';

export function mapHttpError(error: HttpErrorResponse): Observable<never> {
  let message = 'Ocurrió un error inesperado. Intenta nuevamente.';

  if (error.status === 0) {
    message = 'No se pudo conectar con el servidor. Verifica tu conexión.';
  } else if (error.status === 404) {
    message = 'El recurso solicitado no existe.';
  } else if (error.status === 500) {
    message = 'Error interno del servidor. Intenta más tarde.';
  } else if (error.error?.message) {
    message = error.error.message;
  }

  return throwError(() => new Error(message));
}
