// src/Repositories/IInvoiceRepository.ts
import { Invoice } from '../Models/Invoice';

export interface IInvoiceRepository {
  findById(id: string): Invoice | null;
  findByUserId(userId: string): Invoice[];
  findAll(): Invoice[];
  save(invoice: Invoice): Invoice;
  update(invoice: Invoice): Invoice;
}
