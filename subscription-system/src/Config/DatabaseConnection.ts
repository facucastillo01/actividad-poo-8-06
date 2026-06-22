// src/Config/DatabaseConnection.ts
// PATRÓN: Singleton
// Garantiza una única instancia de la "base de datos" en memoria
// durante todo el ciclo de vida de la aplicación.

import { User } from '../Models/User';
import { Subscription } from '../Models/Subscription';
import { Invoice } from '../Models/Invoice';

export class DatabaseConnection {
  private static instance: DatabaseConnection | null = null;

  // Almacenamiento en memoria (simula persistencia)
  public users: Map<string, User> = new Map();
  public subscriptions: Map<string, Subscription> = new Map();
  public invoices: Map<string, Invoice> = new Map();

  // Constructor privado: impide la instanciación directa con "new"
  private constructor() {
    console.log('[DB] Conexión a base de datos en memoria inicializada.');
  }

  // Punto de acceso global único
  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  public clear(): void {
    this.users.clear();
    this.subscriptions.clear();
    this.invoices.clear();
  }
}
