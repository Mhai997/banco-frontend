import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Movimiento } from '@core/models';
import { MovimientosService } from '../../services/movimientos.service';

@Component({
  selector: 'app-movimientos-list',
  templateUrl: './movimientos-list.component.html',
  styleUrls: ['./movimientos-list.component.css']
})
export class MovimientosListComponent implements OnInit, OnDestroy {
  movimientos: Movimiento[] = [];
  filteredMovimientos: Movimiento[] = [];
  selectedMovimiento: Movimiento | null = null;
  isModalOpen = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  searchTerm = '';
  private destroy$ = new Subject<void>();

  constructor(private movimientosService: MovimientosService) {}

  ngOnInit(): void {
    this.loadMovimientos();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadMovimientos(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.movimientosService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Movimiento[]) => {
          this.movimientos = data;
          this.filteredMovimientos = data;
          this.isLoading = false;
        },
        error: (error: Error) => {
          this.errorMessage = error.message;
          this.isLoading = false;
        }
      });
  }

  onSearch(term: string): void {
    this.searchTerm = term.toLowerCase();
    
    if (!term) {
      this.filteredMovimientos = this.movimientos;
      return;
    }

    this.filteredMovimientos = this.movimientos.filter(movimiento =>
      movimiento.numeroCuenta?.toLowerCase().includes(this.searchTerm) ||
      movimiento.tipoMovimiento.toLowerCase().includes(this.searchTerm)
    );
  }

  openCreateModal(): void {
    this.selectedMovimiento = null;
    this.isModalOpen = true;
  }

  openEditModal(movimiento: Movimiento): void {
    this.selectedMovimiento = { ...movimiento };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedMovimiento = null;
  }

  onMovimientoSaved(): void {
    this.closeModal();
    this.loadMovimientos();
    this.successMessage = 'Movimiento guardado exitosamente';
    setTimeout(() => this.successMessage = '', 3000);
  }

  deleteMovimiento(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('¿Está seguro de eliminar este movimiento?')) {
      this.isLoading = true;
      
      this.movimientosService.delete(id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.loadMovimientos();
            this.successMessage = 'Movimiento eliminado exitosamente';
            setTimeout(() => this.successMessage = '', 3000);
          },
          error: (error: Error) => {
            this.errorMessage = error.message;
            this.isLoading = false;
          }
        });
    }
  }

  formatDate(date: Date | string): string {
    if (typeof date === 'string') {
      return new Date(date).toLocaleDateString('es-ES');
    }
    return date.toLocaleDateString('es-ES');
  }
}
