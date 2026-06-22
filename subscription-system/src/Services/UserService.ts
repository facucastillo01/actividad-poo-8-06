// src/Services/UserService.ts
// Responsabilidad única: lógica de negocio de usuarios
// PRINCIPIO D: depende de IUserRepository (abstracción), no de InMemoryUserRepository

import { IUserRepository } from '../Repositories/IUserRepository';
import { User, NotificationPreference } from '../Models/User';
function generateId(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}

export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}

  register(name: string, email: string, preference: NotificationPreference): User {
    const existing = this.userRepository.findByEmail(email);
    if (existing) {
      throw new Error(`Ya existe un usuario con el email: ${email}`);
    }

    const user = new User(generateId(), email, name, preference);
    return this.userRepository.save(user);
  }

  findById(id: string): User {
    const user = this.userRepository.findById(id);
    if (!user) throw new Error(`Usuario con id ${id} no encontrado`);
    return user;
  }

  listAll(): User[] {
    return this.userRepository.findAll();
  }
}
