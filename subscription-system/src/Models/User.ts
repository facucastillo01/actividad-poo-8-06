// src/Models/User.ts
// Responsabilidad única: clase pura de datos para el usuario

export enum NotificationPreference {
  EMAIL = 'EMAIL',
  SMS = 'SMS',
  PUSH = 'PUSH',
}

export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name: string,
    public readonly notificationPreference: NotificationPreference,
    public isPremium: boolean = false,
    public readonly createdAt: Date = new Date()
  ) {}
}
