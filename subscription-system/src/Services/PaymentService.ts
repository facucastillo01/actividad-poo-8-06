// src/Services/PaymentService.ts
// PATRÓN: Observer — PaymentService es el "Subject"
// Responsabilidad: procesar pagos y notificar a los observers
// PRINCIPIO O: se registran nuevos observers sin modificar este servicio

import { IPaymentObserver, PaymentEvent } from '../Observers/IPaymentObserver';
import { IInvoiceRepository } from '../Repositories/IInvoiceRepository';
import { ISubscriptionRepository } from '../Repositories/ISubscriptionRepository';
import { IUserRepository } from '../Repositories/IUserRepository';
import { Invoice, InvoiceStatus } from '../Models/Invoice';
import { SubscriptionStatus } from '../Models/Subscription';

function generateId(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}

export class PaymentService {
  // Lista de observers registrados (bajo acoplamiento total)
  private observers: IPaymentObserver[] = [];

  constructor(
    private readonly invoiceRepository: IInvoiceRepository,
    private readonly subscriptionRepository: ISubscriptionRepository,
    private readonly userRepository: IUserRepository
  ) {}

  // --- Gestión de observers (Subject) ---

  registerObserver(observer: IPaymentObserver): void {
    this.observers.push(observer);
  }

  removeObserver(observer: IPaymentObserver): void {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  private notifyAll(event: PaymentEvent): void {
    console.log('\n  ⚡ Disparando eventos a observers...');
    for (const observer of this.observers) {
      observer.onPaymentSuccess(event);
    }
  }

  // --- Lógica de pago ---

  processPayment(userId: string, subscriptionId: string): Invoice {
    const user = this.userRepository.findById(userId);
    if (!user) throw new Error(`Usuario ${userId} no encontrado`);

    const subscription = this.subscriptionRepository.findById(subscriptionId);
    if (!subscription) throw new Error(`Suscripción ${subscriptionId} no encontrada`);

    if (subscription.status !== SubscriptionStatus.ACTIVE) {
      throw new Error('La suscripción no está activa');
    }

    // Crear factura pendiente
    const invoice = new Invoice(
      generateId(),
      userId,
      subscriptionId,
      subscription.plan.price
    );
    this.invoiceRepository.save(invoice);

    // Simular procesamiento del pago (siempre exitoso en el demo)
    console.log(`\n  💳 Procesando pago de $${subscription.plan.price}...`);
    const paymentSuccessful = true; // En prod: llamaría al gateway real

    if (paymentSuccessful) {
      invoice.status = InvoiceStatus.PAID;
      (invoice as any).paidAt = new Date();
      this.invoiceRepository.update(invoice);

      // PATRÓN OBSERVER: notificar a todos los observers registrados
      const event: PaymentEvent = { invoice, user, subscription };
      this.notifyAll(event);

      console.log(`\n  ✅ Pago completado exitosamente. Factura: ${invoice.id}`);
    } else {
      invoice.status = InvoiceStatus.FAILED;
      this.invoiceRepository.update(invoice);
      throw new Error('El pago fue rechazado');
    }

    return invoice;
  }
}
