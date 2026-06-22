// src/Models/Subscription.ts
// Responsabilidad única: entidad pura de suscripción

import { Plan } from './Plan';

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

export class Subscription {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly plan: Plan,
    public status: SubscriptionStatus = SubscriptionStatus.ACTIVE,
    public readonly startDate: Date = new Date(),
    public renewalDate: Date = new Date(Date.now() + plan.durationDays * 86400000)
  ) {}
}
