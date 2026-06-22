// src/Factories/NotificationFactory.ts
// PATRÓN: Factory Method
// PRINCIPIO O (Abierto/Cerrado): para agregar WhatsApp, solo crear WhatsAppNotifier sin tocar este archivo
// PRINCIPIO I (Segregación): INotifier tiene una sola responsabilidad

import { NotificationPreference } from '../Models/User';

// Interfaz específica — no una clase dios con todo
export interface INotifier {
  send(to: string, subject: string, body: string): void;
}

// --- Implementaciones concretas (cada una con su única responsabilidad) ---

export class EmailNotifier implements INotifier {
  send(to: string, subject: string, body: string): void {
    console.log(`  📧 [EMAIL] Para: ${to}`);
    console.log(`     Asunto: ${subject}`);
    console.log(`     Cuerpo: ${body}`);
  }
}

export class SmsNotifier implements INotifier {
  send(to: string, subject: string, body: string): void {
    console.log(`  📱 [SMS] Para: ${to} | Mensaje: ${body}`);
  }
}

export class PushNotifier implements INotifier {
  send(to: string, subject: string, body: string): void {
    console.log(`  🔔 [PUSH] Para: ${to} | Notificación: ${subject}`);
  }
}

// --- La Fábrica: el cliente solo llama a create() sin conocer las clases concretas ---

export class NotificationFactory {
  // PRINCIPIO O: si mañana llega WhatsApp, agrego el case sin modificar lo existente
  static create(preference: NotificationPreference): INotifier {
    switch (preference) {
      case NotificationPreference.EMAIL:
        return new EmailNotifier();
      case NotificationPreference.SMS:
        return new SmsNotifier();
      case NotificationPreference.PUSH:
        return new PushNotifier();
      default:
        // Garantiza que el switch es exhaustivo en tiempo de compilación
        const _exhaustive: never = preference;
        throw new Error(`Canal de notificación no soportado: ${_exhaustive}`);
    }
  }
}
