// src/Repositories/ISubscriptionRepository.ts
import { Subscription } from '../Models/Subscription';

export interface ISubscriptionRepository {
  findById(id: string): Subscription | null;
  findByUserId(userId: string): Subscription[];
  findAll(): Subscription[];
  save(subscription: Subscription): Subscription;
  update(subscription: Subscription): Subscription;
  delete(id: string): boolean;
}
