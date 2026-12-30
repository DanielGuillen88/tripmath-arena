import mongoose from 'mongoose';
import { VALIDATORS, ERROR_MESSAGES, CONSTANTS } from '@tripmath-arena/com'

// Sub-esquema para cada participante confirmado del viaje
const memberSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    role: {
      type: String,
      required: true,
      enum: CONSTANTS.TRIP_ROLES,
      default: 'member',
    },
  },
  { _id: false }
);

// Esquema principal del Viaje
const tripSchema = new mongoose.Schema(
  {
    title: {
        type: String,
        required: [true, ERROR_MESSAGES.AUTH.MISSING_FIELDS],
        trim: true,
        validate: [
            VALIDATORS.isValidString, 
            ERROR_MESSAGES.TRIP.TITLE_REQUIRED
            ]
    },
    validate: {
        type: String,
        required: [true, ERROR_MESSAGES.AUTH.MISSING_FIELDS],
        trim: true,
        match: [
            VALIDATORS.isValidString, 
            ERROR_MESSAGES.TRIP.DESTINATION_REQUIRED
            ]
    },
    description: {
        type: String,
        trim: true,
        default: '',
    },
    startDate: {
        type: Date,
        required: [true, ERROR_MESSAGES.TRIP.START_DATE_REQUIRED],
        validate: [
            VALIDATORS.isValidDate,
            ERROR_MESSAGES.TRIP.INVALID_DATE
        ]
    },
    endDate: {
        type: Date,
        required: [true, ERROR_MESSAGES.TRIP.END_DATE_REQUIRED],
        validate: [
            VALIDATORS.isValidDate,
            ERROR_MESSAGES.TRIP.INVALID_DATE
        ]
    },
    budgetPerPerson: {
        type: Number,
        required: [true, ERROR_MESSAGES.AUTH.MISSING_FIELDS],
        min: [1, ERROR_MESSAGES.TRIP.INVALID_BUDGET],
    },
    currency: {
        type: String,
        default: 'EUR',
        uppercase: true,
        trim: true,
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    members: [memberSchema],
  },
  {
    timestamps: true,
  }
);

// Configuramos la transformación del documento al formato JSON
tripSchema.set('toJSON', {

    // Personalizamos los datos que se devolverán al cliente
    transform: (_, ret) => {

        // Creamos una propiedad id a partir del identificador
        // _id de MongoDB y lo convertimos en una cadena de texto
        ret.id = ret._id.toString();

        // Eliminamos el identificador original de MongoDB
        // para evitar tener dos campos con el mismo identificador
        delete ret._id;

        // Eliminamos el campo interno de versionado de Mongoose
        delete ret.__v;

        // Devolvemos el objeto JSON transformado
        return ret;
    },
});

export default mongoose.model('Trip', tripSchema);