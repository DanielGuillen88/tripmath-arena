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
}