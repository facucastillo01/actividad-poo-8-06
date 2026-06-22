// src/Controllers/SubscriptionController.ts
import { SubscriptionService } from '../Services/SubscriptionService';
import { PlanFactory, PlanType } from '../Factories/PlanFactory';

export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  subscribe(userId: string, planType: PlanType) {
    console.log(`\n[SubscriptionController] Suscribiendo usuario ${userId} al plan "${planType}"`);
    try {
      // Factory crea el plan sin que el controlador conozca las clases concretas
      const plan = PlanFactory.create(planType);
      const subscription = this.subscriptionService.subscribe(userId, plan);
      console.log(`  ✅ Suscripción creada: ${subscription.id}`);
      console.log(`     Plan: ${plan.name} | Precio: $${plan.price} | Renovación: ${subscription.renewalDate.toLocaleDateString('es-AR')}`);
      return { success: true, data: subscription };
    } catch (error: any) {
      console.error(`  ❌ Error: ${error.message}`);
      return { success: false, error: error.message };
    }
  }

  getUserSubscriptions(userId: string) {
    const subs = this.subscriptionService.findByUser(userId);
    return { success: true, data: subs };
  }
}
