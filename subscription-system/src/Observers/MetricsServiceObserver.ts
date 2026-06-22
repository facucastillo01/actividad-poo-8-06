// src/Observers/MetricsServiceObserver.ts
// Responsabilidad única: actualizar métricas de ingresos ante un pago exitoso

import { IPaymentObserver, PaymentEvent } from './IPaymentObserver';

export class MetricsServiceObserver implements IPaymentObserver {
  private totalRevenue: number = 0;
  private totalTransactions: number = 0;

  onPaymentSuccess(event: PaymentEvent): void {
    this.totalRevenue += event.invoice.amount;
    this.totalTransactions++;

    console.log(`  📊 [MÉTRICAS] Ingreso registrado: +$${event.invoice.amount}`);
    console.log(`     Total acumulado: $${this.totalRevenue.toFixed(2)} | Transacciones: ${this.totalTransactions}`);
  }

  getMetrics() {
    return { totalRevenue: this.totalRevenue, totalTransactions: this.totalTransactions };
  }
}
