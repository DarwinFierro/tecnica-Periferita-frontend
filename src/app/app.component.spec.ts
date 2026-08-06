import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { AppComponent } from './app.component';
import { environment } from '../environments/environment';

describe('AppComponent', () => {
  let httpMock: HttpTestingController;
  const tasksUrl = `${environment.apiUrl}/tasks`;
  const statusUrl = `${environment.apiUrl}/status`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  function flushPendingRequests(): void {
    httpMock.expectOne(tasksUrl).flush({ success: true, message: 'OK', data: [] });
    httpMock.match(statusUrl).forEach((req) => req.flush({ success: true, message: 'OK', data: [] }));
  }

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();

    fixture.detectChanges();
    flushPendingRequests();
  });

  it(`should have the 'tecnica-periferita-frontend' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('tecnica-periferita-frontend');

    fixture.detectChanges();
    flushPendingRequests();
  });

  it('should render the task list heading', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    flushPendingRequests();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Gestión de Tareas');
  });
});
