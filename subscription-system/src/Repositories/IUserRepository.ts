// src/Repositories/IUserRepository.ts
// PRINCIPIO I (Segregación de interfaces): interfaz específica para usuarios

import { User } from '../Models/User';

export interface IUserRepository {
  findById(id: string): User | null;
  findByEmail(email: string): User | null;
  findAll(): User[];
  save(user: User): User;
  update(user: User): User;
  delete(id: string): boolean;
}
