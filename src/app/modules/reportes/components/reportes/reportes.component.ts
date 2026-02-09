import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Reporte, Cliente } from '@core/models';
import { ReportesService } from '../../services/reportes.service';
import { PdfService } from '../../services/pdf.service';
import { ClientesService } from '../../../clientes/services/clientes.service';

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css']
})
export class ReportesComponent implements OnInit, OnDestroy {
  reportes: Reporte[] = [];
  filteredReportes: Reporte[] = [];
  clientes: Cliente[] = [];
  filterForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  searchTerm = '';
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private reportesService: ReportesService,
    private pdfService: PdfService,
    private clientesService: ClientesService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadClientes();
    this.loadReportes();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    
    this.filterForm = this.fb.group({
      clienteId: [''],
      fechaInicio: [this.formatDateForInput(firstDay)],
      fechaFin: [this.formatDateForInput(today)]
    });
  }

  private loadClientes(): void {
    this.clientesService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Cliente[]) => {
          this.clientes = data;
        },
        error: (error: Error) => {
          console.error('Error al cargar clientes:', error);
        }
      });
  }

  loadReportes(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const { clienteId, fechaInicio, fechaFin } = this.filterForm.value;

    this.reportesService.getEstadoCuenta(clienteId, fechaInicio, fechaFin)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Reporte[]) => {
          this.reportes = data;
          this.filteredReportes = data;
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
      this.filteredReportes = this.reportes;
      return;
    }

    this.filteredReportes = this.reportes.filter(reporte =>
      reporte.cliente.toLowerCase().includes(this.searchTerm) ||
      reporte.numeroCuenta.toLowerCase().includes(this.searchTerm) ||
      reporte.tipo.toLowerCase().includes(this.searchTerm)
    );
  }

  downloadPDF(): void {
    if (this.filteredReportes.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    this.pdfService.generateReportePDF(this.filteredReportes);
  }

  formatDate(date: Date | string): string {
    if (typeof date === 'string') {
      return new Date(date).toLocaleDateString('es-ES');
    }
    return date.toLocaleDateString('es-ES');
  }

  private formatDateForInput(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getTotalSaldoInicial(): number {
    return this.filteredReportes.reduce((sum, r) => sum + r.saldoInicial, 0);
  }

  getTotalMovimientos(): number {
    return this.filteredReportes.reduce((sum, r) => sum + r.movimiento, 0);
  }

  getTotalSaldoDisponible(): number {
    return this.filteredReportes.reduce((sum, r) => sum + r.saldoDisponible, 0);
  }
}
