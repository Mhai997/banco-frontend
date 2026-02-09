import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Movimiento } from '@core/models';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MovimientosService {
  private apiUrl = `${environment.apiUrl}/movimientos`;
  private movimientosSubject = new BehaviorSubject<Movimiento[]>([]);
  public movimientos$ = this.movimientosSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<Movimiento[]> {
    return this.http.get<Movimiento[]>(this.apiUrl).pipe(
      tap((movimientos: Movimiento[]) => this.movimientosSubject.next(movimientos)),
      catchError(this.handleError)
    );
  }

  getById(id: number): Observable<Movimiento> {
    return this.http.get<Movimiento>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  create(movimiento: Movimiento): Observable<Movimiento> {
    return this.http.post<Movimiento>(this.apiUrl, movimiento).pipe(
      tap(() => this.refreshMovimientos()),
      catchError(this.handleError)
    );
  }

  update(id: number, movimiento: Movimiento): Observable<Movimiento> {
    return this.http.put<Movimiento>(`${this.apiUrl}/${id}`, movimiento).pipe(
      tap(() => this.refreshMovimientos()),
      catchError(this.handleError)
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.refreshMovimientos()),
      catchError(this.handleError)
    );
  }

  private refreshMovimientos(): void {
    this.getAll().subscribe();
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ha ocurrido un error';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
errorMessage = error.error?.message || `Error del servidor: ${error.status}`;
    }
    
    return throwError(() => new Error(errorMessage));
  }
}
