// src/main.ts
// Prueba de Concepto — Simulación de un contenedor IoC
// Ejecuta el flujo completo: registro → suscripción → pago → observers

import { ConsoleView } from './Views/ConsoleView';

// --- Config (Singleton) ---
import { DatabaseConnection } from './Config/DatabaseConnection';

// --- Repositories ---
import { InMemoryUserRepository } from './Repositories/InMemoryUserRepository';
import { InMemorySubscriptionRepository } from './Repositories/InMemorySubscriptionRepository';
import { InMemoryInvoiceRepository } from './Repositories/InMemoryInvoiceRepository';

// --- Services ---
import { UserService } from './Services/UserService';
import { SubscriptionService } from './Services/SubscriptionService';
import { PaymentService } from './Services/PaymentService';

// --- Observers ---
import { EmailNotificationObserver } from './Observers/EmailNotificationObserver';
import { MetricsServiceObserver } from './Observers/MetricsServiceObserver';
import { AccessControlObserver } from './Observers/AccessControlObserver';

// --- Controllers ---
import { UserController } from './Controllers/UserController';
import { SubscriptionController } from './Controllers/SubscriptionController';
import { PaymentController } from './Controllers/PaymentController';

// --- Models ---
import { NotificationPreference } from './Models/User';

// ==========================================================
//  CONTENEDOR IoC MANUAL (Composition Root)
//  PRINCIPIO D: las dependencias se inyectan aquí,
//  las clases nunca crean sus propias dependencias.
// ==========================================================

function bootstrap() {
  ConsoleView.title('Sistema de Gestión de Suscripciones y Facturación');
  ConsoleView.section('Inicializando contenedor de dependencias...');

  // 1. Singleton — única instancia de DB en toda la app
  const db = DatabaseConnection.getInstance();
  ConsoleView.success('DatabaseConnection (Singleton) inicializado');

  // 2. Repositorios (todos usan el mismo Singleton internamente)
  const userRepo = new InMemoryUserRepository();
  const subscriptionRepo = new InMemorySubscriptionRepository();
  const invoiceRepo = new InMemoryInvoiceRepository();
  ConsoleView.success('Repositorios inicializados (IUserRepository, ISubscriptionRepository, IInvoiceRepository)');

  // 3. Servicios (dependen de interfaces, no de implementaciones)
  const userService = new UserService(userRepo);
  const subscriptionService = new SubscriptionService(subscriptionRepo, userRepo);
  const paymentService = new PaymentService(invoiceRepo, subscriptionRepo, userRepo);
  ConsoleView.success('Servicios de negocio inicializados');

  // 4. Observers — registrados en el Subject (PaymentService)
  //    PRINCIPIO O: agregar un nuevo observer aquí NO modifica PaymentService
  const metricsObserver = new MetricsServiceObserver();
  paymentService.registerObserver(new EmailNotificationObserver());
  paymentService.registerObserver(metricsObserver);
  paymentService.registerObserver(new AccessControlObserver(userRepo));
  ConsoleView.success('Observers registrados (Email, Métricas, AccesoControl)');

  // 5. Controllers (MVC)
  const userController = new UserController(userService);
  const subscriptionController = new SubscriptionController(subscriptionService);
  const paymentController = new PaymentController(paymentService, subscriptionService);
  ConsoleView.success('Controladores MVC listos\n');

  // ==========================================================
  //  FLUJO COMPLETO DE DEMOSTRACIÓN
  // ==========================================================

  ConsoleView.title('Demostración del flujo completo');

  // --- Historia 1: Registro de usuario ---
  ConsoleView.section('HISTORIA 1: Registro de usuarios');

  const result1 = userController.register(
    'María García',
    'maria@example.com',
    NotificationPreference.EMAIL
  );

  const result2 = userController.register(
    'Carlos López',
    'carlos@example.com',
    NotificationPreference.SMS
  );

  const result3 = userController.register(
    'Ana Martínez',
    'ana@example.com',
    NotificationPreference.PUSH
  );

  if (!result1.success || !result2.success || !result3.success) {
    console.error('Error al registrar usuarios');
    process.exit(1);
  }

  const userId1 = result1.data!.id;
  const userId2 = result2.data!.id;
  const userId3 = result3.data!.id;

  // --- Historia 2: Suscripción a planes (Factory en acción) ---
  ConsoleView.section('HISTORIA 2: Suscripción a planes (Factory Method)');

  const sub1 = subscriptionController.subscribe(userId1, 'premium');
  const sub2 = subscriptionController.subscribe(userId2, 'pro');
  const sub3 = subscriptionController.subscribe(userId3, 'free');

  // --- Historia 3: Procesamiento de pagos (Observer en acción) ---
  ConsoleView.section('HISTORIA 3: Procesamiento de pagos (Observer Pattern)');

  console.log('\n━━━ Pago de María (plan Premium, canal EMAIL) ━━━');
  paymentController.processPaymentForUser(userId1);

  console.log('\n━━━ Pago de Carlos (plan Pro, canal SMS) ━━━');
  paymentController.processPaymentForUser(userId2);

  // Plan Free no genera cobro (precio $0) pero sí dispara observers
  console.log('\n━━━ Pago de Ana (plan Free, canal PUSH, $0) ━━━');
  paymentController.processPaymentForUser(userId3);

  // --- Estado final ---
  ConsoleView.section('ESTADO FINAL DEL SISTEMA');
  userController.listUsers();

  const metrics = metricsObserver.getMetrics();
  console.log(`\n📊 Métricas finales:`);
  console.log(`   Total ingresos:      $${metrics.totalRevenue.toFixed(2)}`);
  console.log(`   Total transacciones: ${metrics.totalTransactions}`);

  const allInvoices = invoiceRepo.findAll();
  console.log(`\n🧾 Facturas emitidas: ${allInvoices.length}`);
  allInvoices.forEach((inv) => {
    console.log(`   - Factura ${inv.id}: $${inv.amount} | Estado: ${inv.status}`);
  });

  ConsoleView.separator('═');
  console.log('  DEMOSTRACIÓN COMPLETADA EXITOSAMENTE');
  ConsoleView.separator('═');
  console.log('');

  console.log('Patrones demostrados:');
  console.log('  ✅ Singleton     → DatabaseConnection (una sola instancia en toda la app)');
  console.log('  ✅ Factory Method → NotificationFactory + PlanFactory');
  console.log('  ✅ Repository    → IUserRepository, ISubscriptionRepository, IInvoiceRepository');
  console.log('  ✅ Observer      → PaymentService notificó a 3 observers en cadena');
  console.log('  ✅ MVC           → Controllers → Services → Repositories → Models');
  console.log('');
  console.log('Principios SOLID aplicados:');
  console.log('  ✅ S → Cada clase tiene una sola responsabilidad');
  console.log('  ✅ O → Nuevos canales/planes/observers = nueva clase, sin tocar existentes');
  console.log('  ✅ L → FreePlan/PremiumPlan/ProPlan son intercambiables (heredan Plan)');
  console.log('  ✅ I → INotifier, IPaymentObserver, IRepository son interfaces específicas');
  console.log('  ✅ D → Controllers y Services dependen de interfaces, nunca de clases concretas');
}

bootstrap();
