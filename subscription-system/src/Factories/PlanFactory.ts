// src/Factories/PlanFactory.ts
// PATRÓN: Factory Method para planes
// PRINCIPIO O: agregar CryptoPlan → solo crear clase + case, sin tocar servicios

import { Plan, FreePlan, PremiumPlan, ProPlan } from '../Models/Plan';

export type PlanType = 'free' | 'premium' | 'pro';

export class PlanFactory {
  static create(type: PlanType): Plan {
    switch (type) {
      case 'free':
        return new FreePlan();
      case 'premium':
        return new PremiumPlan();
      case 'pro':
        return new ProPlan();
      default:
        const _exhaustive: never = type;
        throw new Error(`Tipo de plan no soportado: ${_exhaustive}`);
    }
  }
}
