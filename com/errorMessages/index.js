export const ERROR_MESSAGES = {
    COMMON: {
        ROUTE_NOT_FOUND: '⛔️ Ruta no encontrada ⛔️',
        INVALID_ID: '❌ Identificador no válido ❌',
        INTERNAL_SERVER_ERROR: '💥 Error interno del servidor 💥',
    },

    AUTH: {
        MISSING_FIELDS: '🙏🏻 Por favor, completa todos los campos obligatorios del formulario 🫶🏻',

        INVALID_NAME: '❌ Introduce tu nombre y apellido válidos (solo letras, mínimo dos palabras) 🙏🏻',
        INVALID_EMAIL: '❌ Introduce un correo electrónico válido 🙏🏻',
        INVALID_PHONE: '❌ Introduce un número de teléfono válido, 9 dígitos sin guiones ni letras 🙏🏻',
        INVALID_PASSWORD: '❌ La contraseña debe tener al menos 6 caracteres 🙏🏻',
        
        INVALID_EMOJI: '❌ Emoticono no válido ❌',
        INVALID_COLOR: '❌ Color de fondo no válido ❌',
        
        EMAIL_ALREADY_EXISTS: '⚠️ Ya existe una cuenta con ese correo electrónico 🥲',
        PHONE_ALREADY_EXISTS: '⚠️ Ya existe una cuenta registrada con ese número de teléfono 🥲',

        USER_NOT_FOUND: '⁉️ No existe ningún usuario registrado con esos datos 🥲',    
        INVALID_CREDENTIALS: '❌ Credenciales inválidas 😵',

        NOT_AUTHORIZED: '⛔️ No autorizado, se requiere autenticación ❌',
        NOT_AUTHORIZED_TOKEN: '⛔️ Token inválido o caducado 💥',
  },

    TRIP: {
        MISSING_FIELDS: '🙏🏻 Por favor, completa todos los campos obligatorios del viaje 🫶🏻',
        
        TITLE_REQUIRED: '🗺️ El título del viaje es obligatorio 😅',
        DESTINATION_REQUIRED: '📍 El destino del viaje es obligatorio 🛫',
        INVALID_BUDGET: '💶 El presupuesto por persona debe ser igual o superior a 1 🤑',
        INVALID_DESCRIPTION: '⚠️ La descripción debe ser un texto o dejarse vacía ⚠️',

        START_DATE_REQUIRED: '⚠️ La fecha de inicio es obligatoria ⚠️',
        END_DATE_REQUIRED: '⚠️ La fecha de finalización es obligatoria ⚠️',
        INVALID_DATE: '📅 La fecha introducida no es válida ❌',
        INVALID_DATES_RANGE: '📅 La fecha de fin no puede ser anterior a la fecha de inicio ⁉️',

        FORBIDDEN_ACCESS: '⛔️ No tienes acceso a este viaje 🚫',
        FORBIDDEN_MANAGE_MEMBERS: '⛔️ Solo el creador del viaje puede gestionar participantes 🚫',
        FORBIDDEN_EDIT: '⛔️ No tienes permisos para editar este viaje (solo el creador) 🚫',
        FORBIDDEN_DELETE: '⛔️ No tienes permisos para eliminar este viaje (solo el creador) 🚫',
        FORBIDDEN_REMOVE_OWNER: '⛔️ No puedes eliminar al creador del viaje 🚫',
        NOT_MEMBER: '🚫 El usuario no forma parte de este viaje ⁉️',
        PENDING_SETTLEMENTS: '⚠️ No se puede expulsar a este participante porque tiene gastos o deudas registradas en el viaje 🤑',

        INVALID_ID: '❌ ID de viaje no válido ⁉️',
        NOT_FOUND: '⁉️ Viaje no encontrado ❌',
        NOT_MATCHING_NAME: '⁉️ El nombre introducido no coincide con el título del viaje ⁉️',
  },

    INVITATION: {
        MISSING_FIELDS: '🙏🏻 Por favor, completa todos los campos de la invitación 🫶🏻',
        
        INVITED_BY_REQUIRED: '👤 El usuario remitente es obligatorio ⚠️',
        INVITED_USER_REQUIRED: '👤 El usuario destinatario es obligatorio ⚠️',
        TRIP_REQUIRED: '🌍 El viaje es obligatorio ⚠️',
        MEMBER_PHONE_REQUIRED: '📱 Debes indicar el teléfono del participante 👤',

        USER_NOT_REGISTERED: '❌ No existe ningún usuario registrado con ese número de teléfono ⁉️',
        SELF_INVITATION: '⚠️ No puedes invitarte a ti mismo al viaje ⚠️',
        ALREADY_MEMBER: '‼️ El usuario ya forma parte de este viaje ⁉️',
        
        NOT_FOUND: '❌ No se ha encontrado ninguna invitación pendiente 📭',
        PENDING_INVITATION: '📬 El usuario ya tiene una invitación pendiente de aceptar ⏳',
        ALREADY_RESPONDED: '⚠️ La invitación ya ha sido respondida ⚠️',
        
        INVALID_STATUS: '⚠️ El estado de la invitación no es válido ⚠️',
        FORBIDDEN_ACTION: '⛔️ No tienes permiso para responder o cancelar esta invitación ⛔️',
  },
  EXPENSE: {
        MISSING_FIELDS: '🙏🏻 Por favor, completa todos los campos del gasto 🫶🏻',

        TRIP_REQUIRED: '🌍 El viaje es obligatorio ⚠️',
        TITLE_REQUIRED: '💸 Debes indicar el título del gasto ⚠️',
        INVALID_AMOUNT: '🤑 El importe del gasto debe ser superior a cero ⁉️',
        INVALID_TYPE: '⚠️ El tipo de gasto no es válido ⁉️',
        INVALID_CATEGORY: '⚠️ La categoría del gasto no es válida ⁉️',
        INVALID_DATE: '📅 La fecha del gasto no es válida ⚠️',
        PAID_BY_REQUIRED: '❌ Debes indicar quién ha pagado el gasto ⁉️',

        // Validaciones del reparto
        SPLIT_USER_REQUIRED: '⚠️ Debes indicar el participante del reparto 👤',
        INVALID_SPLIT_AMOUNT: '💸 El importe asignado al participante no es válido ❌',
        INVALID_SPLIT_TOTAL: '🤑 La suma de los importes repartidos debe coincidir con el importe total del gasto ⁉️',
        DUPLICATE_SPLIT_USER: '⚠️ No puedes incluir al mismo participante más de una vez en el reparto ⚠️',
        SPLITS_REQUIRED: '❌ Debes indicar los participantes del gasto compartido ⁉️',
        PERSONAL_EXPENSE_SPLITS: '⛔️ Un gasto personal no puede repartirse entre participantes ⛔️',

        // Validaciones de los controladores
        NOT_FOUND: '❌ No se ha encontrado el gasto ⁉️',
        USER_NOT_MEMBER: '👤 El usuario no forma parte de este viaje ⁉️',
        FORBIDDEN_ACTION: '⛔️ No tienes permiso para realizar esta acción sobre el gasto ⛔️',
    },
}