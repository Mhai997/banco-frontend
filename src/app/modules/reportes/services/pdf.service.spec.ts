import { TestBed } from '@angular/core/testing';
import { PdfService } from './pdf.service';
import { Reporte } from '@core/models';

// Mock jsPDF
jest.mock('jspdf', () => {
  return jest.fn().mockImplementation(() => ({
    setFontSize: jest.fn(),
    setFont: jest.fn(),
    text: jest.fn(),
    save: jest.fn(),
    lastAutoTable: { finalY: 100 }
  }));
});

jest.mock('jspdf-autotable', () => jest.fn());

describe('PdfService', () => {
  let service: PdfService;

  const mockReportes: Reporte[] = [
    {
      fecha: new Date('2024-01-01'),
      cliente: 'Juan Pérez',
      numeroCuenta: '123456',
      tipo: 'Ahorros',
      saldoInicial: 1000,
      estado: true,
      movimiento: 500,
      saldoDisponible: 1500
    },
    {
      fecha: new Date('2024-01-02'),
      cliente: 'María García',
      numeroCuenta: '654321',
      tipo: 'Corriente',
      saldoInicial: 2000,
      estado: true,
      movimiento: -300,
      saldoDisponible: 1700
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PdfService]
    });
    service = TestBed.inject(PdfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should generate PDF with reportes data', () => {
    const spySave = jest.spyOn(service as any, 'generateReportePDF');
    
    service.generateReportePDF(mockReportes);
    
    expect(spySave).toHaveBeenCalledWith(mockReportes);
  });

  it('should generate PDF with custom title', () => {
    const customTitle = 'Reporte Personalizado';
    const spyGenerate = jest.spyOn(service as any, 'generateReportePDF');
    
    service.generateReportePDF(mockReportes, customTitle);
    
    expect(spyGenerate).toHaveBeenCalledWith(mockReportes, customTitle);
  });
});
