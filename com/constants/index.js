export const CONSTANTS = {

    // Configuración por defecto del avatar del usuario
    DEFAULT_AVATAR: {
        emoji: '👤',
        backgroundColor: '#FFFFFF',
    },

    // Roles de usuario en un viaje
    TRIP_ROLES: [ 'owner', 'member' ],

    // Estado de invitaciones
    INVITATION_STATUSES: ['pending', 'accepted', 'rejected'],

    // Tipos de gastos
    EXPENSE_TYPES: [
        { value: 'shared', label: 'Compartido' },
        { value: 'personal', label: 'Personal' },
    ],

    // Categorías de gastos
    EXPENSE_CATEGORIES: [
        { value: 'accommodation', label: '🏨 Alojamiento 🛏️' },
        { value: 'transport', label: '✈️ Transpotre 🚘' },
        { value: 'food', label: '🍔 Comida 🍺' },
        { value: 'activities', label: '⚽️ Actividades 🎢' },
        { value: 'shopping', label: '🛍️ Compras 🎁' },
        { value: 'other', label: '📦 Otros gastos 💸' },
    ],
    
    // Métodos de pago para la liquidación de deudas
    PAYMENT_METHODS: [
        { value: 'bizum', label: '🤑 Bizum 📲' },
        { value: 'cash', label: '💵 Efectivo 💰' },
        { value: 'bank_transfer', label: '💸 Transferencia 🏦' },
        { value: 'other', label: '📦 Otros métodos 🏴‍☠️' },
    ],

    // Estados de las liquidaciones de deudas
    SETTLEMENT_STATUSES: [
        { value: 'completed', label: '✅ Liquidada' },
        { value: 'revoked', label: '↩️ Revocada' },
    ],
}