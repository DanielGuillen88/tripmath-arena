import mongoose from 'mongoose'
import { VALIDATORS, ERROR_MESSAGES, CONSTANTS } from '@tripmath-arena/com'

// Subesquema de asignación de un pago a un gasto compartido
const allocationSchema = new mongoose.Schema(
    {
        // Identificador único del gasto compartido
        expense: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Expense',
            required: [true, ERROR_MESSAGES.SETTLEMENT.EXPENSE_REQUIRED],
        },

        // Importe de la deuda liquidado en este gasto
        amount: {
            type: Number,
            required: [true, ERROR_MESSAGES.SETTLEMENT.MISSING_FIELDS],
            min: [0.01, ERROR_MESSAGES.SETTLEMENT.INVALID_ALLOCATION_AMOUNT],
        },
    },
    { _id: false }
)

// Esquema principal de las liquidaciones de deudas entre participantes
const settlementSchema = new mongoose.Schema(
    {
        // Identificador único de la operación
        operationId: {
            type: String,
            required: [true, ERROR_MESSAGES.SETTLEMENT.OPERATION_ID_REQUIRED],
            unique: true,
            trim: true,
        },

        trip: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Trip',
            required: [true, ERROR_MESSAGES.SETTLEMENT.TRIP_REQUIRED],
        },

        payer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, ERROR_MESSAGES.SETTLEMENT.MISSING_PAYER],
        },

        recipient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, ERROR_MESSAGES.SETTLEMENT.MISSING_RECIPIENT],
        },

        amount: {
            type: Number,
            required: [true, ERROR_MESSAGES.SETTLEMENT.MISSING_FIELDS],
            min: [0.01, ERROR_MESSAGES.SETTLEMENT.INVALID_AMOUNT],
        },

        method: {
            type: String,
            required: true,
            enum: {
                values: CONSTANTS.PAYMENT_METHODS.map(method => method.value),
                message: ERROR_MESSAGES.SETTLEMENT.INVALID_METHOD,
            },
            default: 'bizum',
        },

        status: {
            type: String,
            required: true,
            enum: {
                values: CONSTANTS.SETTLEMENT_STATUSES.map(status => status.value),
                message: ERROR_MESSAGES.SETTLEMENT.INVALID_STATUS,
            },
            default: 'completed',
        },

        date: {
            type: Date,
            required: true,
            default: Date.now,
            validate: [
                VALIDATORS.isValidDate,
                ERROR_MESSAGES.SETTLEMENT.INVALID_DATE
            ],
        },

        notes: {
            type: String,
            trim: true,
            default: '',
        },

        // Asignación del importe liquidado a cada gasto compartido
        allocations: {
            type: [allocationSchema],
            required: true,
            validate: [
                allocations => Array.isArray(allocations) && allocations.length > 0,
                ERROR_MESSAGES.SETTLEMENT.EXPENSE_REQUIRED,
            ],
        },

        // Fecha en la que se revocó la liquidación
        revokedAt: {
            type: Date,
            default: null,
        },

        // Usuario que ha revocado la liquidación
        revokedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,
        },

        // Motivo por el que se ha revocado la liquidación
        revocationReason: {
            type: String,
            trim: true,
            default: '',
        },
    },
    {
        timestamps: true,
    },
)

// Índice para facilitar las consultas de liquidaciones por participantes
settlementSchema.index({
    trip: 1,
    payer: 1,
    recipient: 1,
    status: 1,
})

// Índice para localizar las liquidaciones asociadas a un gasto
settlementSchema.index({
    'allocations.expense': 1,
    status: 1,
})

// Personalizamos los datos de la liquidación devueltos en formato JSON
settlementSchema.set('toJSON', {
    transform: (_, ret) => {

        // Convertimos el identificador de MongoDB en un string
        ret.id = ret._id.toString()

        // Eliminamos los campos internos de MongoDB y Mongoose
        delete ret._id
        delete ret.__v

        return ret
    },
})

export default mongoose.model('Settlement', settlementSchema)

// EJEMPLO DE ESTRUCTURA
// {
//     operationId: 'operationUUID',
//     trip: 'tripId',
//     payer: 'pabloId',
//     recipient: 'anaId',
//     amount: 75,
//     method: 'bizum',
//     status: 'completed',
//     date: new Date(),
//     notes: 'Pago de alojamiento y cena',
//     allocations: [
//         { expense: 'expenseId001', amount: 50 },
//         { expense: 'expenseId002', amount: 25 },
//     ],
//     revokedAt: null,
//     revokedBy: null,
//     revocationReason: '',
// }