import mongoose from 'mongoose'
import { VALIDATORS, ERROR_MESSAGES, CONSTANTS } from '@tripmath-arena/com'

// Subesquema parte de un gasto compartido asignado
const splitSchema = new mongoose.Schema(
    {
        // Participante al que se le asigna parte del gasto
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, ERROR_MESSAGES.EXPENSE.SPLIT_USER_REQUIRED],
        },

        // Importe del gasto asignado al participante
        amount: {
            type: Number,
            required: [true, ERROR_MESSAGES.EXPENSE.MISSING_FIELDS],
            min: [0, ERROR_MESSAGES.EXPENSE.INVALID_AMOUNT],
        },
    },
    { _id: false }
)

// Esquema principal de los gastos del viaje
const expenseSchema = new mongoose.Schema(
    {
        trip: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Trip',
            required: [true, ERROR_MESSAGES.EXPENSE.TRIP_REQUIRED],
        },

        title: {
            type: String,
            required: [true, ERROR_MESSAGES.EXPENSE.TITLE_REQUIRED],
            trim: true,
            validate: [
                VALIDATORS.isValidString,
                ERROR_MESSAGES.EXPENSE.TITLE_REQUIRED
            ],
        },

        amount: {
            type: Number,
            required: [true, ERROR_MESSAGES.EXPENSE.MISSING_FIELDS],
            min: [0.01, ERROR_MESSAGES.EXPENSE.INVALID_AMOUNT],
        },

        // Tipo de gasto: compartido o personal
        type: {
            type: String,
            required: [true, ERROR_MESSAGES.EXPENSE.MISSING_FIELDS],
            enum: {
                values: CONSTANTS.EXPENSE_TYPES.map(type => type.value),
                message: ERROR_MESSAGES.EXPENSE.INVALID_TYPE,
            },
            default: 'personal',
        },

        // Categoría a la que pertenece el gasto
        category: {
            type: String,
            required: true,
            enum: {
                values: CONSTANTS.EXPENSE_CATEGORIES.map(category => category.value),
                message: ERROR_MESSAGES.EXPENSE.INVALID_CATEGORY,
            },
            default: 'other',
        },

        // Fecha en la que se realizó el gasto
        date: {
            type: Date,
            required: true,
            default: Date.now,
            validate: [
                VALIDATORS.isValidDate,
                ERROR_MESSAGES.EXPENSE.INVALID_DATE
            ],
        },

        paidBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, ERROR_MESSAGES.EXPENSE.PAID_BY_REQUIRED],
        },

        // Reparto del gasto entre los participantes
        // En los gastos personales permanecerá vacío
        splits: {
            type: [splitSchema],
            default: [],
        },
    },
    {
        timestamps: true,
    },
)

// Personalizamos los datos del gasto devueltos en formato JSON
expenseSchema.set('toJSON', {
    transform: (_, ret) => {

        // Convertimos el identificador de MongoDB en un string
        ret.id = ret._id.toString()

        // Eliminamos los campos internos de MongoDB y Mongoose
        delete ret._id
        delete ret.__v

        return ret
    },
})

export default mongoose.model('Expense', expenseSchema)

// EJEMPLOS DE ESTRUCTURA
// PERSONAL
// {
//     trip: 'tripId',
//     title: 'Alojamiento',
//     amount: 400,
//     type: 'shared',
//     category: 'accommodation',
//     paidBy: 'anaId',
//     splits: [
//         { user: 'anaId', amount: 100 },
//         { user: 'pabloId', amount: 100 },
//         { user: 'mariaId', amount: 100 },
//         { user: 'davidId', amount: 100 },
//     ],
// }
// COMPARTIDO
// {
//     trip: 'tripId',
//     title: 'Alojamiento',
//     amount: 400,
//     type: 'shared',
//     category: 'accommodation',
//     paidBy: 'anaId',
//     splits: [
//         { user: 'anaId', amount: 100 },
//         { user: 'pabloId', amount: 100 },
//         { user: 'mariaId', amount: 100 },
//         { user: 'davidId', amount: 100 },
//     ],
// }