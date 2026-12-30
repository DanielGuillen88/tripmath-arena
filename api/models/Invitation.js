import mongoose from 'mongoose'
import { ERROR_MESSAGES, CONSTANTS } from '@tripmath-arena/com'

const invitationSchema = new mongoose.Schema(
    {
        // Viaje al que se invita al usuario
        trip: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Trip',
            required: [true, ERROR_MESSAGES.INVITATION.TRIP_REQUIRED],
        },

        invitedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, ERROR_MESSAGES.INVITATION.INVITED_BY_REQUIRED],
        },

        invitedUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, ERROR_MESSAGES.INVITATION.INVITED_USER_REQUIRED],
        },

        // Estado actual de la invitación
        status: {
            type: String,
            required: true,
            enum: {
                values: CONSTANTS.INVITATION_STATUSES,
                message: ERROR_MESSAGES.INVITATION.INVALID_STATUS,
            },
            default: 'pending',
        },
    },
    {
        timestamps: true,
    },
)

// una invitación pendiente por viaje y usuario
invitationSchema.index(
  { trip: 1, invitedUser: 1 },
  {
    unique: true, 
    partialFilterExpression: { status: 'pending' } }
);

// Personalizamos los datos de la invitación devueltos en formato JSON
invitationSchema.set('toJSON', {
    transform: (_, ret) => {

        // Convertimos el identificador de MongoDB en un string
        ret.id = ret._id.toString()

        // Eliminamos los campos internos de MongoDB y Mongoose
        delete ret._id
        delete ret.__v

        return ret
    },
})

export default mongoose.model('Invitation', invitationSchema)