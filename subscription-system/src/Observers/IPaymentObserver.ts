// src/Observers/IPaymentObserver.ts
// PATRÓN: Observer
// PRINCIPIO I: interfaz específica para observadores de pagos
// PRINCIPIO O: agregar un nuevo observer no modifica el PaymentService

import { Invoice } from '../Models/Invoice';
import { User } from '../Models/User';
import { Subscription } from '../Models/Subscription';

export interface PaymentEvent {
  invoice: Invoice;
  user: User;
  subscription: Subscription;
}

export interface IPaymentObserver {
  onPaymentSuccess(event: PaymentEvent): void;
}
