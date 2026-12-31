🌍 TripMath Arena

TripMath Arena es una aplicación web para organizar viajes en grupo y gestionar sus gastos, presupuestos individuales y deudas entre participantes. Su objetivo es facilitar el control económico de un viaje, diferenciando los gastos personales de los compartidos y permitiendo registrar y revocar liquidaciones de forma trazable.
Proyecto en desarrollo. Los modelos se encuentran en fase de diseño e implementación inicial. Los casos de uso y endpoints descritos representan funcionalidades previstas, no necesariamente disponibles todavía.

Uso y casos de uso
- Registrarse e iniciar sesión con una cuenta personal.
- Crear un viaje indicando título, destino, fechas, moneda y presupuesto estimado por persona.
- Invitar a usuarios registrados mediante su número de teléfono.
- Aceptar o rechazar invitaciones y gestionar participantes según sus permisos.
- Registrar gastos personales y compartidos, indicando quién ha pagado y cómo se distribuye el importe.
- Consultar el gasto individual acumulado y compararlo con el presupuesto previsto.
- Consultar las deudas entre participantes y registrar pagos parciales o completos.
- Revocar liquidaciones registradas por error, conservando el historial económico.

Ejemplo de uso
Ana crea un viaje con un presupuesto de 500 € por persona e invita a Pablo, María y David. Ana adelanta 400 € por el alojamiento, repartidos a partes iguales. Cada participante consume 100 € de su presupuesto y los otros tres deben 100 € a Ana.

Si Pablo registra un Bizum de 60 € a Ana, su deuda pendiente pasa a ser de 40 €, pero su gasto individual sigue siendo de 100 €. Si se revoca esa liquidación por error, la deuda vuelve a ser de 100 €. La revocación solo modifica el registro contable de la aplicación, no devuelve dinero automáticamente.

Arquitectura del proyecto
El proyecto se organiza como un monorepo JavaScript:
Paquete	Responsabilidad
app	Interfaz de usuario
api	API REST con Node.js, Express, MongoDB y Mongoose
@tripmath-arena/com	Constantes, validadores y mensajes de error compartidos

API
Endpoints previstos
Las rutas siguientes constituyen una propuesta inicial de contrato REST. Se actualizarán conforme se implementen los routers, controladores y mecanismos de autorización. El prefijo /api también es provisional.
Método	Endpoint	Descripción

POST	/api/auth/register	Registrar usuario

POST	/api/auth/login	Iniciar sesión

GET	/api/auth/me	Consultar usuario autenticado

GET	/api/trips	Listar viajes accesibles

POST	/api/trips	Crear viaje

GET	/api/trips/:tripId	Consultar viaje

PATCH	/api/trips/:tripId	Editar viaje

DELETE	/api/trips/:tripId	Eliminar viaje si las reglas de integridad lo permiten

DELETE	/api/trips/:tripId/members/:userId	Retirar participante

POST	/api/trips/:tripId/invitations	Invitar mediante teléfono

GET	/api/invitations	Consultar invitaciones

PATCH	/api/invitations/:invitationId	Aceptar o rechazar invitación

DELETE	/api/invitations/:invitationId	Cancelar invitación pendiente

GET	/api/trips/:tripId/expenses	Listar gastos

POST	/api/trips/:tripId/expenses	Registrar gasto

PATCH	/api/trips/:tripId/expenses/:expenseId	Editar gasto

DELETE	/api/trips/:tripId/expenses/:expenseId	Eliminar gasto si no compromete el historial

GET	/api/trips/:tripId/budget	Consultar presupuesto y consumo individual

GET	/api/trips/:tripId/debts	Consultar deudas pendientes

GET	/api/trips/:tripId/settlements	Consultar liquidaciones

POST	/api/trips/:tripId/settlements	Registrar liquidación

PATCH	/api/trips/:tripId/settlements/:settlementId/revoke	Revocar liquidación

Las operaciones privadas requerirán autenticación y comprobación de permisos. Los gastos personales deberán protegerse según la política de visibilidad que se defina.

Modelo de datos
MongoDB almacena los documentos y Mongoose define sus esquemas. Las referencias entre documentos utilizan ObjectId, nunca títulos ni nombres.
Modelo	Campos principales	Responsabilidad
User	name, email, phone, password, avatar	Usuarios y autenticación
Trip	title, destination, description, startDate, endDate, budgetPerPerson, currency, owner, members	Viajes, presupuesto y participantes
Invitation	trip, invitedBy, invitedUser, status	Invitaciones entre usuarios
Expense	trip, title, amount, type, category, date, paidBy, splits	Gastos personales y compartidos
Settlement	operationId, trip, payer, recipient, amount, method, date, notes, allocations, status, revokedAt, revokedBy, revocationReason	Liquidaciones y revocaciones (diseño objetivo)

```mermaid
erDiagram
    USER ||--o{ TRIP : owns
    USER }o--o{ TRIP : participates
    TRIP ||--o{ INVITATION : contains
    USER ||--o{ INVITATION : sends
    USER ||--o{ INVITATION : receives
    TRIP ||--o{ EXPENSE : contains
    USER ||--o{ EXPENSE : pays
    EXPENSE ||--o{ SPLIT : distributes
    USER ||--o{ SPLIT : owes_share
    TRIP ||--o{ SETTLEMENT : contains
    USER ||--o{ SETTLEMENT : pays
    USER ||--o{ SETTLEMENT : receives
    SETTLEMENT ||--|{ ALLOCATION : distributes
    EXPENSE ||--o{ ALLOCATION : references
```
Split y Allocation son subdocumentos embebidos, no colecciones independientes. El diagrama representa relaciones lógicas, no restricciones de claves foráneas aplicadas automáticamente por MongoDB.

Reglas de negocio previstas
- User: correo y teléfono únicos; contraseña almacenada mediante hash y excluida de las respuestas públicas.
- Trip: presupuesto estimado por persona; fecha final igual o posterior a la inicial; control de permisos y participantes.
- Invitation: una única invitación pendiente por viaje y destinatario mediante índice único parcial.
- Expense: los gastos personales no tienen reparto; los compartidos distribuyen su importe entre participantes sin duplicados. El total del reparto debe coincidir con el importe del gasto.
- Settlement: cada asignación identifica un gasto compartido por su ID y su importe liquidado. Se permiten pagos parciales sin superar la deuda. El identificador de operación se reutiliza en reintentos para prevenir duplicados.
- Las liquidaciones revocadas se conservan en el historial y se excluyen del cálculo de deuda. No se eliminan documentos referenciados de forma que queden referencias huérfanas.
- Los cálculos monetarios se realizarán en céntimos enteros. Las operaciones concurrentes requerirán transacciones y control de concurrencia.

Presupuesto y deudas
El gasto individual es la suma de los gastos personales y las partes asignadas de los gastos compartidos. El presupuesto restante se calcula restando ese gasto del presupuesto por persona. Las liquidaciones no se contabilizan como nuevos gastos.

Las deudas se calculan dinámicamente a partir de los repartos de gastos y las asignaciones de liquidaciones válidas. No se prevé una colección independiente de deudas.

Cobertura de tests
Estado: pendiente de medición. No se dispone todavía de resultados verificados ni de un porcentaje de cobertura. La herramienta de testing y los comandos de ejecución se documentarán cuando se configuren.

Área	Casos de prueba previstos	Estado
Validadores compartidos	Email, teléfono, contraseña, fechas y otros formatos	Pendiente
User	Registro, duplicados, hash y serialización segura	Pendiente
Trip	Fechas, presupuesto, permisos y participantes	Pendiente
Invitation	Invitaciones duplicadas, aceptación y rechazo	Pendiente
Expense	Repartos, importes, pertenencia al viaje y presupuesto	Pendiente
Settlement	Pagos parciales, duplicados, revocación, concurrencia y referencias huérfanas	Pendiente
API	Autenticación, autorización, respuestas HTTP y errores	Pendiente
Se documentarán las métricas de líneas, ramas, funciones y sentencias una vez ejecutada la suite de pruebas.

Estado del desarrollo
- [x] Definición inicial de la arquitectura y los modelos principales.
- [x] Documentación inicial del proyecto.
- [ ] Verificación de esquemas e índices contra MongoDB.
- [ ] Implementación y verificación de controladores, rutas y reglas de negocio.
- [ ] Implementación de la interfaz y flujos de usuario.
- [ ] Configuración de tests y medición de cobertura.
- [ ] Documentación definitiva de endpoints y puesta en marcha.