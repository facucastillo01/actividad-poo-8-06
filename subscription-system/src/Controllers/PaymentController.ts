// src/Controllers/PaymentController.ts
import { PaymentService } from '../Services/PaymentService';
import { SubscriptionService } from '../Services/SubscriptionService';

export class PaymentController {
  constructor(
    private readonly paymentService: PaymentService,
    private readonly subscriptionService: SubscriptionService
  ) {}

  processPaymentForUser(userId: string) {
    console.log(`\n[PaymentController] Procesando pago para usuario: ${userId}`);
    try {
      const subscription = this.subscriptionService.getActiveSubscription(userId);
      if (!subscription) {
        throw new Error('El usuario no tiene una suscripción activa');
      }

      const invoice = this.paymentService.processPayment(userId, subscription.id);
      return { success: true, data: invoice };
    } catch (error: any) {
      console.error(`  ❌ Error en pago: ${error.message}`);
      return { success: false, error: error.message };
    }
  }
}
