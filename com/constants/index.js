export const CONSTANTS = {

    // Configuración por defecto del avatar del usuario
    DEFAULT_AVATAR: {
        emoji: '👤',
        backgroundColor: '#FFFFFF',
    },

    TRIP_ROLES: [ 'owner', 'member' ],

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
    
}