export const ERROR_MESSAGES = {
    COMMON: {
        ROUTE_NOT_FOUND: '⛔️ Ruta no encontrada',
        INVALID_ID: '❌ Identificador no válido',
        INTERNAL_SERVER_ERROR: '💥 Error interno del servidor',
    },

    AUTH: {
        // Validaciones de los campos
        MISSING_FIELDS: '🙏🏻 Por favor, completa todos los campos obligatorios del formulario',
        INVALID_NAME: '👤 Introduce un nombre y apellido válidos (solo letras, mínimo dos palabras)',
        INVALID_EMAIL: '📧 Introduce un correo electrónico válido',
        INVALID_PHONE: '📱 Introduce un número de teléfono español válido',
        INVALID_PASSWORD: '🔑 La contraseña debe tener al menos 6 caracteres y un número',

        INVALID_CURRENT_PASSWORD: '🔒 La contraseña actual no es correcta',
        SAME_PASSWORD: '❌ La nueva contraseña debe ser diferente a la actual',

        // Validaciones del avatar
        INVALID_EMOJI: '❌ Emoticono no válido para tu avatar',
        INVALID_COLOR: '🎨 Color de fondo no válido para tu avatar',

        // Validaciones de usuarios
        EMAIL_ALREADY_EXISTS: '⚠️ Ya existe una cuenta con ese correo electrónico',
        PHONE_ALREADY_EXISTS: '⚠️ Ya existe una cuenta registrada con ese número de teléfono',
        USER_NOT_FOUND: '🔍 No existe ningún usuario registrado con esos datos',
        INVALID_CREDENTIALS: '🔐 Credenciales inválidas',

        // Validaciones de autenticación
        NOT_AUTHORIZED: '⛔️ No autorizado, se requiere autenticación',
        NOT_AUTHORIZED_TOKEN: '🔐 Token inválido o caducado',
    },

    TRIP: {
        // Validaciones de los campos
        MISSING_FIELDS: '🙏🏻 Por favor, completa todos los campos obligatorios del viaje',
        TITLE_REQUIRED: '🗺️ El título del viaje es obligatorio',
        DESTINATION_REQUIRED: '📍 El destino del viaje es obligatorio',
        INVALID_BUDGET: '💶 El presupuesto por persona debe ser igual o superior a 1',
        INVALID_DESCRIPTION: '⚠️ La descripción debe ser un texto o dejarse vacía',

        // Validaciones de las fechas
        START_DATE_REQUIRED: '📅 La fecha de inicio es obligatoria',
        END_DATE_REQUIRED: '📅 La fecha de finalización es obligatoria',
        INVALID_DATE: '📅 La fecha introducida no es válida',
        INVALID_DATES_RANGE: '📅 La fecha de finalización no puede ser anterior a la fecha de inicio',

        // Validaciones de permisos
        FORBIDDEN_ACCESS: '⛔️ No tienes acceso a este viaje',
        FORBIDDEN_MANAGE_MEMBERS: '⛔️ Solo el creador del viaje puede gestionar participantes',
        FORBIDDEN_EDIT: '⛔️ Solo el creador puede editar este viaje',
        FORBIDDEN_DELETE: '⛔️ Solo el creador puede eliminar este viaje',
        FORBIDDEN_REMOVE_OWNER: '⛔️ No puedes eliminar al creador del viaje',

        // Validaciones de los participantes
        NOT_MEMBER: '👤 El usuario no forma parte de este viaje',
        PENDING_SETTLEMENTS: '⚠️ No se puede expulsar a este participante porque tiene gastos o deudas registradas en el viaje',

        // Validaciones del viaje
        INVALID_ID: '❌ Identificador del viaje no válido',
        NOT_FOUND: '🔍 Viaje no encontrado',
        NOT_MATCHING_NAME: '⚠️ El nombre introducido no coincide con el título del viaje',
        HAS_FINANCIAL_RECORDS: '⛔️ No se puede eliminar el viaje porque tiene movimientos económicos registrados',
    },

    INVITATION: {
        // Validaciones de los campos
        MISSING_FIELDS: '🙏🏻 Por favor, completa todos los campos de la invitación',
        INVITED_BY_REQUIRED: '👤 El usuario remitente es obligatorio',
        INVITED_USER_REQUIRED: '👤 El usuario destinatario es obligatorio',
        TRIP_REQUIRED: '🌍 El viaje es obligatorio',
        MEMBER_PHONE_REQUIRED: '📱 Debes indicar el teléfono del participante',

        // Validaciones de los participantes
        USER_NOT_REGISTERED: '🔍 No existe ningún usuario registrado con ese número de teléfono',
        SELF_INVITATION: '⚠️ No puedes invitarte a ti mismo al viaje',
        ALREADY_MEMBER: '👤 El usuario ya forma parte de este viaje',

        // Validaciones de la invitación
        NOT_FOUND: '🔍 No se ha encontrado ninguna invitación pendiente',
        PENDING_INVITATION: '📬 El usuario ya tiene una invitación pendiente',
        ALREADY_RESPONDED: '⚠️ La invitación ya ha sido respondida',
        INVALID_STATUS: '❌ El estado de la invitación no es válido',
        FORBIDDEN_ACTION: '⛔️ No tienes permiso para responder o cancelar esta invitación',
    },

    EXPENSE: {
        // Validaciones de los campos
        MISSING_FIELDS: '🙏🏻 Por favor, completa todos los campos del gasto',
        TRIP_REQUIRED: '🌍 El viaje es obligatorio',
        TITLE_REQUIRED: '📝 Debes indicar el título del gasto',
        INVALID_AMOUNT: '💶 El importe del gasto debe ser superior a cero',
        INVALID_AMOUNT_PRECISION: '💶 El importe debe tener como máximo dos decimales',
        INVALID_TYPE: '❌ El tipo de gasto no es válido',
        INVALID_CATEGORY: '❌ La categoría del gasto no es válida',
        INVALID_DATE: '📅 La fecha del gasto no es válida',
        PAID_BY_REQUIRED: '👤 Debes indicar quién ha pagado el gasto',

        // Validaciones del reparto
        SPLIT_USER_REQUIRED: '👤 Debes indicar el participante del reparto',
        INVALID_SPLIT_AMOUNT: '💶 El importe asignado al participante no es válido',
        INVALID_SPLIT_TOTAL: '🧮 La suma de los importes repartidos debe coincidir con el importe total del gasto',
        DUPLICATE_SPLIT_USER: '⚠️ No puedes incluir al mismo participante más de una vez en el reparto',
        SPLITS_REQUIRED: '👥 Debes indicar los participantes del gasto compartido',
        PERSONAL_EXPENSE_SPLITS: '⛔️ Un gasto personal no puede repartirse entre participantes',

        // Validaciones del gasto
        NOT_FOUND: '🔍 No se ha encontrado el gasto',
        USER_NOT_MEMBER: '👤 El usuario no forma parte de este viaje',
        FORBIDDEN_ACTION: '⛔️ No tienes permiso para realizar esta acción sobre el gasto',

        // Protección de gastos con liquidaciones asociadas
        HAS_SETTLEMENTS: '⚠️ El gasto tiene liquidaciones asociadas',
        FORBIDDEN_EDIT_SETTLED: '⛔️ No puedes modificar el importe o el reparto de un gasto con liquidaciones activas',
        FORBIDDEN_DELETE_SETTLED: '⛔️ No puedes eliminar un gasto con liquidaciones registradas',
    },

    SETTLEMENT: {
        // Validaciones de los campos
        MISSING_FIELDS: '🙏🏻 Por favor, completa todos los campos del pago',
        EXPENSE_REQUIRED: '💰 Debes asociar la liquidación a un gasto compartido',
        TRIP_REQUIRED: '🌍 El viaje es obligatorio',
        MISSING_PAYER: '👤 Selecciona quién realiza el pago',
        MISSING_RECIPIENT: '👤 Selecciona quién recibe el pago',
        INVALID_AMOUNT: '💶 El importe del pago debe ser superior a cero',
        INVALID_AMOUNT_PRECISION: '💶 El importe debe tener como máximo dos decimales',
        INVALID_METHOD: '❌ El método de pago no es válido',
        INVALID_DATE: '📅 La fecha del pago no es válida',
        INVALID_NOTES: '📝 Las notas deben ser un texto o dejarse vacías',
        INVALID_STATUS: '❌ El estado de la liquidación no es válido',

        // Validaciones de los participantes
        SELF_PAYMENT: '⚠️ No puedes realizar un pago a ti mismo',
        USER_NOT_MEMBER: '👤 El usuario no forma parte de este viaje',

        // Validaciones de las deudas
        NO_PENDING_DEBT: '🎉 No existe ninguna deuda pendiente con este usuario',
        EXCEEDS_DEBT: '⚠️ El importe del pago supera la deuda pendiente',

        // Validaciones de los gastos asociados
        INVALID_EXPENSE: '❌ El gasto asociado al pago no es válido',
        EXPENSE_NOT_FOUND: '🔍 No se ha encontrado el gasto asociado a la liquidación',
        EXPENSE_NOT_IN_TRIP: '⚠️ El gasto asociado no pertenece a este viaje',
        EXPENSE_NOT_SHARED: '⛔️ Solo se pueden liquidar deudas de gastos compartidos',
        DUPLICATE_EXPENSE: '⚠️ No puedes incluir el mismo gasto más de una vez en la liquidación',
        INVALID_EXPENSE_PAYER: '⚠️ El pagador no tiene una deuda con el receptor en este gasto',
        INVALID_ALLOCATION_AMOUNT: '💶 El importe asignado al gasto no es válido',
        INVALID_ALLOCATION_TOTAL: '🧮 La suma de los importes asignados debe coincidir con el importe total de la liquidación',

        // Prevención de operaciones duplicadas
        OPERATION_ID_REQUIRED: '⚠️ El identificador de la operación es obligatorio',
        INVALID_OPERATION_ID: '❌ El identificador de la operación no es válido',
        DUPLICATE_OPERATION: '⚠️ Esta operación ya ha sido registrada',

        // Validaciones de la revocación
        ALREADY_REVOKED: '⚠️ La liquidación ya ha sido revocada',
        REVOCATION_REASON_REQUIRED: '📝 Debes indicar el motivo de la revocación',
        INVALID_REVOCATION_REASON: '❌ El motivo de la revocación no es válido',
        FORBIDDEN_REVOCATION: '⛔️ No tienes permiso para revocar esta liquidación',
        FORBIDDEN_DELETE: '⛔️ Las liquidaciones no se pueden eliminar, únicamente revocar',

        // Validaciones de la liquidación
        NOT_FOUND: '🔍 No se ha encontrado la liquidación',
        FORBIDDEN_ACTION: '⛔️ No tienes permiso para realizar esta acción sobre la liquidación',
        CONCURRENT_OPERATION: '⚠️ La deuda ha cambiado durante la operación. Actualiza los datos e inténtalo de nuevo',
    },
}