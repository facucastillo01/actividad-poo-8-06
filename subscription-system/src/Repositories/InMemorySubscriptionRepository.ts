// src/Repositories/InMemorySubscriptionRepository.ts
import { ISubscriptionRepository } from './ISubscriptionRepository';
import { Subscription } from '../Models/Subscription';
import { DatabaseConnection } from '../Config/DatabaseConnection';

export class InMemorySubscriptionRepository implements ISubscriptionRepository {
  private db: DatabaseConnection;

  constructor() {
    this.db = DatabaseConnection.getInstance();
  }

  findById(id: string): Subscription | null {
    return this.db.subscriptions.get(id) ?? null;
  }

  findByUserId(userId: string): Subscription[] {
    return Array.from(this.db.subscriptions.values()).filter(
      (s) => s.userId === userId
    );
  }

  findAll(): Subscription[] {
    return Array.from(this.db.subscriptions.values());
  }

  save(subscription: Subscription): Subscription {
    this.db.subscriptions.set(subscription.id, subscription);
    return subscription;
  }

  update(subscription: Subscription): Subscription {
    if (!this.db.subscriptions.has(subscription.id)) {
      throw new Error(`Suscripción con id ${subscription.id} no encontrada`);
    }
    this.db.subscriptions.set(subscription.id, subscription);
    return subscription;
  }

  delete(id: string): boolean {
    return this.db.subscriptions.delete(id);
  }
}
