export interface Movimiento {
  id?: number;
  fecha: Date | string;
  tipoMovimiento: string;
  valor: number;
  saldo: number;
  cuentaId: number;
  numeroCuenta?: string;
}
