// src/Observers/AccessControlObserver.ts
// Responsabilidad única: activar accesos premium del usuario

import { IPaymentObserver, PaymentEvent } from './IPaymentObserver';
import { IUserRepository } from '../Repositories/IUserRepository';
import { User, NotificationPreference } from '../Models/User';

export class AccessControlObserver implements IPaymentObserver {
  // PRINCIPIO D: depende de la abstracción IUserRepository, no de la implementación concreta
  constructor(private readonly userRepository: IUserRepository) {}

  onPaymentSuccess(event: PaymentEvent): void {
    const { user, subscription } = event;

    // Crear usuario actualizado con isPremium = true
    const updatedUser = new User(
      user.id,
      user.email,
      user.name,
      user.notificationPreference,
      true,
      user.createdAt
    );

    this.userRepository.update(updatedUser);

    console.log(`  🔓 [ACCESO] Usuario "${user.name}" habilitado para plan ${subscription.plan.name}`);
    console.log(`     Funcionalidades: ${subscription.plan.getFeatures().join(', ')}`);
  }
}
