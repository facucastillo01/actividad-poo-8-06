// src/Services/SubscriptionService.ts
// Responsabilidad única: lógica de negocio de suscripciones

import { ISubscriptionRepository } from '../Repositories/ISubscriptionRepository';
import { IUserRepository } from '../Repositories/IUserRepository';
import { Subscription, SubscriptionStatus } from '../Models/Subscription';
import { Plan } from '../Models/Plan';

function generateId(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}

export class SubscriptionService {
  constructor(
    private readonly subscriptionRepository: ISubscriptionRepository,
    private readonly userRepository: IUserRepository
  ) {}

  subscribe(userId: string, plan: Plan): Subscription {
    const user = this.userRepository.findById(userId);
    if (!user) throw new Error(`Usuario ${userId} no encontrado`);

    // Cancelar suscripciones activas anteriores
    const existing = this.subscriptionRepository.findByUserId(userId);
    for (const sub of existing) {
      if (sub.status === SubscriptionStatus.ACTIVE) {
        sub.status = SubscriptionStatus.CANCELLED;
        this.subscriptionRepository.update(sub);
      }
    }

    const subscription = new Subscription(generateId(), userId, plan);
    return this.subscriptionRepository.save(subscription);
  }

  findByUser(userId: string): Subscription[] {
    return this.subscriptionRepository.findByUserId(userId);
  }

  getActiveSubscription(userId: string): Subscription | null {
    const subs = this.subscriptionRepository.findByUserId(userId);
    return subs.find((s) => s.status === SubscriptionStatus.ACTIVE) ?? null;
  }
}
