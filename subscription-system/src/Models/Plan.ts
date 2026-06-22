// src/Models/Plan.ts
// Responsabilidad única: clase base y subtipos de planes.
// PRINCIPIO L (Liskov): FreePlan, PremiumPlan y ProPlan son intercambiables.

export abstract class Plan {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: number,       // en USD
    public readonly durationDays: number
  ) {}

  // Método que TODAS las subclases deben poder cumplir sin romper el sistema
  abstract getDescription(): string;
  abstract getFeatures(): string[];
}

export class FreePlan extends Plan {
  constructor() {
    super('free', 'Free', 0, 30);
  }

  getDescription(): string {
    return 'Plan gratuito con funcionalidades básicas';
  }

  getFeatures(): string[] {
    return ['Acceso limitado', '1 proyecto', 'Soporte por email'];
  }
}

export class PremiumPlan extends Plan {
  constructor() {
    super('premium', 'Premium', 9.99, 30);
  }

  getDescription(): string {
    return 'Plan premium con todas las funcionalidades';
  }

  getFeatures(): string[] {
    return ['Acceso completo', 'Proyectos ilimitados', 'Soporte prioritario', 'Sin anuncios'];
  }
}

export class ProPlan extends Plan {
  constructor() {
    super('pro', 'Pro', 24.99, 30);
  }

  getDescription(): string {
    return 'Plan profesional con funcionalidades avanzadas';
  }

  getFeatures(): string[] {
    return ['Todo Premium', 'API access', 'Reportes avanzados', 'SLA garantizado', 'Soporte 24/7'];
  }
}
