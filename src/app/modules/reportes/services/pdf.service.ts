import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Reporte } from '@core/models';

@Injectable({
  providedIn: 'root'
})
export class PdfService {
  
  generateReportePDF(reportes: Reporte[], titulo: string = 'Reporte de Estado de Cuenta'): void {
    const doc = new jsPDF();
    
    // Título
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text(titulo, 14, 20);
    
    // Fecha de generación
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generado: ${new Date().toLocaleString('es-ES')}`, 14, 28);
    
    // Tabla de datos
    const tableData = reportes.map(r => [
      this.formatDate(r.fecha),
      r.cliente,
      r.numeroCuenta,
      r.tipo,
      this.formatCurrency(r.saldoInicial),
      r.estado ? 'Activa' : 'Inactiva',
      this.formatCurrency(r.movimiento),
      this.formatCurrency(r.saldoDisponible)
    ]);

    autoTable(doc, {
      startY: 35,
      head: [['Fecha', 'Cliente', 'Cuenta', 'Tipo', 'Saldo Inicial', 'Estado', 'Movimiento', 'Saldo Disponible']],
      body: tableData,
      theme: 'grid',
      styles: {
        fontSize: 8,
        cellPadding: 3
      },
      headStyles: {
        fillColor: [30, 58, 138],
        textColor: [255, 255, 255],
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245]
      },
      columnStyles: {
        4: { halign: 'right' },
        6: { halign: 'right' },
        7: { halign: 'right' }
      }
    });

    // Resumen
    const totalInicial = reportes.reduce((sum, r) => sum + r.saldoInicial, 0);
    const totalMovimientos = reportes.reduce((sum, r) => sum + r.movimiento, 0);
    const totalDisponible = reportes.reduce((sum, r) => sum + r.saldoDisponible, 0);

    const finalY = (doc as any).lastAutoTable.finalY + 10;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Resumen:', 14, finalY);
    
    doc.setFont('helvetica', 'normal');
    doc.text(`Total Saldo Inicial: ${this.formatCurrency(totalInicial)}`, 14, finalY + 7);
    doc.text(`Total Movimientos: ${this.formatCurrency(totalMovimientos)}`, 14, finalY + 14);
    doc.text(`Total Saldo Disponible: ${this.formatCurrency(totalDisponible)}`, 14, finalY + 21);

    // Guardar PDF
    const fileName = `reporte_${new Date().getTime()}.pdf`;
    doc.save(fileName);
  }

  private formatDate(date: Date | string): string {
    if (typeof date === 'string') {
      return new Date(date).toLocaleDateString('es-ES');
    }
    return date.toLocaleDateString('es-ES');
  }

  private formatCurrency(value: number): string {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  }
}
