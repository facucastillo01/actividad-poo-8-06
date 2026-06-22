// src/Repositories/InMemoryInvoiceRepository.ts
import { IInvoiceRepository } from './IInvoiceRepository';
import { Invoice } from '../Models/Invoice';
import { DatabaseConnection } from '../Config/DatabaseConnection';

export class InMemoryInvoiceRepository implements IInvoiceRepository {
  private db: DatabaseConnection;

  constructor() {
    this.db = DatabaseConnection.getInstance();
  }

  findById(id: string): Invoice | null {
    return this.db.invoices.get(id) ?? null;
  }

  findByUserId(userId: string): Invoice[] {
    return Array.from(this.db.invoices.values()).filter(
      (i) => i.userId === userId
    );
  }

  findAll(): Invoice[] {
    return Array.from(this.db.invoices.values());
  }

  save(invoice: Invoice): Invoice {
    this.db.invoices.set(invoice.id, invoice);
    return invoice;
  }

  update(invoice: Invoice): Invoice {
    if (!this.db.invoices.has(invoice.id)) {
      throw new Error(`Factura con id ${invoice.id} no encontrada`);
    }
    this.db.invoices.set(invoice.id, invoice);
    return invoice;
  }
}
