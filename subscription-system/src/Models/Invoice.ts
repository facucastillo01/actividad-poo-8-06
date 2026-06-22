// src/Models/Invoice.ts
// Responsabilidad única: entidad pura de factura

export enum InvoiceStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
}

export class Invoice {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly subscriptionId: string,
    public readonly amount: number,
    public status: InvoiceStatus = InvoiceStatus.PENDING,
    public readonly issuedAt: Date = new Date(),
    public paidAt: Date | null = null
  ) {}
}
