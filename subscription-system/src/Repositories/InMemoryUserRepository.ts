// src/Repositories/InMemoryUserRepository.ts
// PATRÓN: Repository — implementación concreta que usa el Singleton
// PRINCIPIO D (Inversión de dependencias): implementa IUserRepository

import { IUserRepository } from './IUserRepository';
import { User } from '../Models/User';
import { DatabaseConnection } from '../Config/DatabaseConnection';

export class InMemoryUserRepository implements IUserRepository {
  // Se inyecta la abstracción DatabaseConnection (Singleton)
  private db: DatabaseConnection;

  constructor() {
    this.db = DatabaseConnection.getInstance();
  }

  findById(id: string): User | null {
    return this.db.users.get(id) ?? null;
  }

  findByEmail(email: string): User | null {
    for (const user of this.db.users.values()) {
      if (user.email === email) return user;
    }
    return null;
  }

  findAll(): User[] {
    return Array.from(this.db.users.values());
  }

  save(user: User): User {
    this.db.users.set(user.id, user);
    return user;
  }

  update(user: User): User {
    if (!this.db.users.has(user.id)) {
      throw new Error(`Usuario con id ${user.id} no encontrado`);
    }
    this.db.users.set(user.id, user);
    return user;
  }

  delete(id: string): boolean {
    return this.db.users.delete(id);
  }
}
