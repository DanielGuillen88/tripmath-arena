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
}