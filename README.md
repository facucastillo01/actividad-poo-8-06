Sistema de Gestión de Suscripciones y Facturación Premium

Este proyecto implementa el backend de un sistema de gestión de suscripciones y facturación aplicando principios SOLID y Patrones de Diseño avanzados en TypeScript. La persistencia se realiza en memoria a través de una arquitectura desacoplada y escalable.


Patrones de Diseño Implementados

PatrónClase principalRol en el sistemaSingletonDatabaseConnectionGarantiza una única instancia de la base de datos en memoria durante todo el ciclo de vida de la aplicaciónFactory MethodNotificationFactory, PlanFactoryInstancia dinámicamente el canal de notificación (Email, SMS, Push) y el tipo de plan (Free, Premium, Pro) sin que el cliente conozca las clases concretasRepositoryIUserRepository, ISubscriptionRepository, IInvoiceRepositoryAísla la lógica de negocio del acceso directo a los datos mediante abstraccionesObserverPaymentService (Subject) + 3 ObserversNotifica reactivamente a EmailNotificationObserver, MetricsServiceObserver y AccessControlObserver ante cada pago exitosoMVCControllers/, Services/, Models/Organiza el flujo separando presentación (View), orquestación (Controller) y datos (Model)


Requisitos Previos


Node.js v18 o superior
npm v9 o superior
Docker (opcional, para ejecución en contenedor)



Estructura de Carpetas

src/
├── Config/
│   └── DatabaseConnection.ts         ← Singleton (base de datos en memoria)
├── Models/
│   ├── User.ts
│   ├── Plan.ts                        ← FreePlan | PremiumPlan | ProPlan
│   ├── Subscription.ts
│   └── Invoice.ts
├── Repositories/
│   ├── IUserRepository.ts             ← Interfaz
│   ├── ISubscriptionRepository.ts     ← Interfaz
│   ├── IInvoiceRepository.ts          ← Interfaz
│   ├── InMemoryUserRepository.ts      ← Implementación concreta
│   ├── InMemorySubscriptionRepository.ts
│   └── InMemoryInvoiceRepository.ts
├── Factories/
│   ├── NotificationFactory.ts         ← Crea Email | SMS | Push notifiers
│   └── PlanFactory.ts                 ← Crea Free | Premium | Pro plans
├── Observers/
│   ├── IPaymentObserver.ts            ← Interfaz del Observer
│   ├── EmailNotificationObserver.ts   ← Envía factura al usuario
│   ├── MetricsServiceObserver.ts      ← Actualiza métricas de ingresos
│   └── AccessControlObserver.ts       ← Habilita accesos premium
├── Services/
│   ├── UserService.ts
│   ├── SubscriptionService.ts
│   └── PaymentService.ts              ← Subject del patrón Observer
├── Controllers/
│   ├── UserController.ts
│   ├── SubscriptionController.ts
│   └── PaymentController.ts
├── Views/
│   └── ConsoleView.ts                 ← Vista CLI (MVC)
└── main.ts                            ← Composition Root (contenedor IoC manual)


Instrucciones de Ejecución

Modo desarrollo

bashnpm install
npm run dev

Modo producción

bashnpm run build
npm start

Con Docker

bashdocker build -t subscription-system .
docker run subscription-system


Flujo de la Demostración

Al ejecutar el proyecto, main.ts actúa como contenedor IoC manual y corre automáticamente tres historias de usuario:

Historia 1 — Registro: Se registran tres usuarios con distintas preferencias de notificación (Email, SMS, Push).

Historia 2 — Suscripción: Cada usuario elige un plan. El PlanFactory instancia el objeto correcto (FreePlan, PremiumPlan, ProPlan) sin que el controlador conozca las clases concretas.

Historia 3 — Pago: El PaymentService procesa el pago y dispara el patrón Observer en cadena:


EmailNotificationObserver → envía la factura usando el canal preferido del usuario (vía NotificationFactory)
MetricsServiceObserver → registra el ingreso y actualiza contadores
AccessControlObserver → activa los accesos premium del usuario


Ejemplo de salida

════════════════════════════════════════════════════════════
  SISTEMA DE GESTIÓN DE SUSCRIPCIONES Y FACTURACIÓN
════════════════════════════════════════════════════════════

[UserController] Registrando usuario: María García <maria@example.com>
   Usuario registrado con id: 1sdwbf6gf...

[SubscriptionController] Suscribiendo usuario al plan "premium"
   Suscripción creada | Plan: Premium | Precio: $9.99

[PaymentController] Procesando pago para usuario...
   Procesando pago de $9.99...

   Disparando eventos a observers...
   [EMAIL] Para: maria@example.com | Factura confirmada
   [MÉTRICAS] Ingreso registrado: +$9.99 | Total acumulado: $9.99
   [ACCESO] Usuario "María García" habilitado para plan Premium

   Pago completado exitosamente.


Principios SOLID Aplicados

PrincipioAplicación concretaS — Single ResponsibilityCada clase hace una sola cosa: el Controller solo coordina el flujo, el Repository solo accede a datos, el Service solo contiene lógica de negocioO — Open/ClosedAgregar un nuevo canal (WhatsApp) o un nuevo plan (Enterprise) implica crear una nueva clase, sin modificar NotificationFactory ni PaymentServiceL — Liskov SubstitutionFreePlan, PremiumPlan y ProPlan heredan de Plan y son completamente intercambiables en cualquier parte del sistemaI — Interface SegregationLas interfaces son específicas: INotifier, IPaymentObserver, IUserRepository — ninguna interfaz agrupa responsabilidades ajenasD — Dependency InversionControllers y Services reciben sus dependencias por constructor (abstracciones), nunca instancian clases concretas con new


Diagrama de Clases UML

+----------------------+          +------------------------+
|   DatabaseConnection |<---------|  InMemoryUserRepo      |
|      (Singleton)     |          |     (Repository)       |
+----------------------+          +------------------------+
          ^                                  ^
          |                                  |
+----------------------+          +------------------------+
|  InMemorySubsRepo    |          |    UserController      |
|     (Repository)     |          |        (MVC)           |
+----------------------+          +------------------------+
          ^                                  |
          |                                  v
+----------------------+          +------------------------+
| SubscriptionContr.   |          |    PaymentService      |
|       (MVC)          |          |  (Subject / Observer)  |
+----------------------+          +------------------------+
                                            |
                              .-------------+-------------.
                              |             |             |
                              v             v             v
                    [EmailObserver] [MetricsObserver] [AccessObserver]
                          |
                          v
                  +-------------------+
                  | NotificationFactory|  ← crea EmailNotifier | SmsNotifier | PushNotifier
                  +-------------------+


Tecnologías


TypeScript 5.3
Node.js 20
ts-node 10.9 (ejecución en desarrollo)
Docker (node:20-alpine)
