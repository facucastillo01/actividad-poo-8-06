// src/Controllers/UserController.ts
// Responsabilidad única: coordinar el flujo de entrada para usuarios
// PRINCIPIO D: depende de UserService (abstracción de lógica), no de repositorios directamente

import { UserService } from '../Services/UserService';
import { NotificationPreference } from '../Models/User';

export class UserController {
  constructor(private readonly userService: UserService) {}

  register(name: string, email: string, preference: NotificationPreference) {
    console.log(`\n[UserController] Registrando usuario: ${name} <${email}>`);
    try {
      const user = this.userService.register(name, email, preference);
      console.log(`  ✅ Usuario registrado con id: ${user.id}`);
      return { success: true, data: user };
    } catch (error: any) {
      console.error(`  ❌ Error: ${error.message}`);
      return { success: false, error: error.message };
    }
  }

  getUser(id: string) {
    try {
      const user = this.userService.findById(id);
      return { success: true, data: user };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  listUsers() {
    const users = this.userService.listAll();
    console.log(`\n[UserController] Listando ${users.length} usuario(s):`);
    users.forEach((u) => console.log(`  - ${u.name} | ${u.email} | Premium: ${u.isPremium}`));
    return { success: true, data: users };
  }
}
