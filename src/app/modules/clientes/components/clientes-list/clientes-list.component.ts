import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Cliente } from '@core/models';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-clientes-list',
  templateUrl: './clientes-list.component.html',
  styleUrls: ['./clientes-list.component.css']
})
export class ClientesListComponent implements OnInit, OnDestroy {
  clientes: Cliente[] = [];
  filteredClientes: Cliente[] = [];
  selectedCliente: Cliente | null = null;
  isModalOpen = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  searchTerm = '';
  private destroy$ = new Subject<void>();

  constructor(private clientesService: ClientesService) {}

  ngOnInit(): void {
    this.loadClientes();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadClientes(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.clientesService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.clientes = data;
          this.filteredClientes = data;
          this.isLoading = false;
        },
        error: (error) => {
          this.errorMessage = error.message;
          this.isLoading = false;
        }
      });
  }

  onSearch(term: string): void {
    this.searchTerm = term.toLowerCase();
    
    if (!term) {
      this.filteredClientes = this.clientes;
      return;
    }

    this.filteredClientes = this.clientes.filter(cliente =>
      cliente.nombre.toLowerCase().includes(this.searchTerm) ||
      cliente.identificacion.toLowerCase().includes(this.searchTerm) ||
      cliente.telefono.includes(this.searchTerm)
    );
  }

  openCreateModal(): void {
    this.selectedCliente = null;
    this.isModalOpen = true;
  }

  openEditModal(cliente: Cliente): void {
    this.selectedCliente = { ...cliente };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedCliente = null;
  }

  onClienteSaved(): void {
    this.closeModal();
    this.loadClientes();
    this.successMessage = 'Cliente guardado exitosamente';
    setTimeout(() => this.successMessage = '', 3000);
  }

  deleteCliente(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('¿Está seguro de eliminar este cliente?')) {
      this.isLoading = true;
      
      this.clientesService.delete(id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.loadClientes();
            this.successMessage = 'Cliente eliminado exitosamente';
            setTimeout(() => this.successMessage = '', 3000);
          },
          error: (error) => {
            this.errorMessage = error.message;
            this.isLoading = false;
          }
        });
    }
  }
}
