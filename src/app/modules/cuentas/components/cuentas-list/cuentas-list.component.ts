import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Cuenta } from '@core/models';
import { CuentasService } from '../../services/cuentas.service';

@Component({
  selector: 'app-cuentas-list',
  templateUrl: './cuentas-list.component.html',
  styleUrls: ['./cuentas-list.component.css']
})
export class CuentasListComponent implements OnInit, OnDestroy {
  cuentas: Cuenta[] = [];
  filteredCuentas: Cuenta[] = [];
  selectedCuenta: Cuenta | null = null;
  isModalOpen = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  searchTerm = '';
  private destroy$ = new Subject<void>();

  constructor(private cuentasService: CuentasService) {}

  ngOnInit(): void {
    this.loadCuentas();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCuentas(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.cuentasService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Cuenta[]) => {
          this.cuentas = data;
          this.filteredCuentas = data;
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
      this.filteredCuentas = this.cuentas;
      return;
    }

    this.filteredCuentas = this.cuentas.filter(cuenta =>
      cuenta.numeroCuenta.toLowerCase().includes(this.searchTerm) ||
      cuenta.tipoCuenta.toLowerCase().includes(this.searchTerm) ||
      cuenta.nombreCliente?.toLowerCase().includes(this.searchTerm)
    );
  }

  openCreateModal(): void {
    this.selectedCuenta = null;
    this.isModalOpen = true;
  }

  openEditModal(cuenta: Cuenta): void {
    this.selectedCuenta = { ...cuenta };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedCuenta = null;
  }

  onCuentaSaved(): void {
    this.closeModal();
    this.loadCuentas();
    this.successMessage = 'Cuenta guardada exitosamente';
    setTimeout(() => this.successMessage = '', 3000);
  }

  deleteCuenta(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('¿Está seguro de eliminar esta cuenta?')) {
      this.isLoading = true;
      
      this.cuentasService.delete(id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.loadCuentas();
            this.successMessage = 'Cuenta eliminada exitosamente';
            setTimeout(() => this.successMessage = '', 3000);
          },
          error: (error: Error) => {
            this.errorMessage = error.message;
            this.isLoading = false;
          }
        });
    }
  }
}
