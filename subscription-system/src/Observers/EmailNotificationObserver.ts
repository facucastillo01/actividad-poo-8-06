// src/Observers/EmailNotificationObserver.ts
// Responsabilidad: enviar factura por email cuando el pago es exitoso

import { IPaymentObserver, PaymentEvent } from './IPaymentObserver';
import { NotificationFactory } from '../Factories/NotificationFactory';

export class EmailNotificationObserver implements IPaymentObserver {
  onPaymentSuccess(event: PaymentEvent): void {
    const { invoice, user, subscription } = event;
    const notifier = NotificationFactory.create(user.notificationPreference);

    notifier.send(
      user.email,
      `Factura #${invoice.id} - Pago confirmado`,
      `Hola ${user.name}, tu pago de $${invoice.amount} por el plan ` +
      `${subscription.plan.name} fue procesado exitosamente. ` +
      `Próxima renovación: ${subscription.renewalDate.toLocaleDateString('es-AR')}.`
    );
  }
}
