import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { VALIDATORS, ERROR_MESSAGES, CONSTANTS } from '@tripmath-arena/com'

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, ERROR_MESSAGES.AUTH.MISSING_FIELDS],
            trim: true,
            match: [
                VALIDATORS.FULL_NAME_REGEX, 
                ERROR_MESSAGES.AUTH.INVALID_NAME
            ]
        },
        email: {
            type: String,
            required: [true, ERROR_MESSAGES.AUTH.MISSING_FIELDS],
            unique: true,
            lowercase:true,
            trim:true,
            match: [
                VALIDATORS.EMAIL_REGEX,
                ERROR_MESSAGES.AUTH.INVALID_EMAIL
            ],
        },
        phone: {
            type: String,
            required: [true, ERROR_MESSAGES.AUTH.MISSING_FIELDS],
            unique: true,
            trim: true,
            set: VALIDATORS.normalizePhone,
            match: [
                VALIDATORS.PHONE_REGEX,
                ERROR_MESSAGES.AUTH.INVALID_PHONE
            ],
        },
        password: {
            type: String,
            required: [true, ERROR_MESSAGES.AUTH.MISSING_FIELDS],
            match: [
                VALIDATORS.PASSWORD_REGEX,
                ERROR_MESSAGES.AUTH.INVALID_PASSWORD
            ],
            select: false,
        },
        avatar: {
            emoji: {
                type: String,
                required: [true, ERROR_MESSAGES.AUTH.MISSING_FIELDS],
                trim: true,
                default: CONSTANTS.DEFAULT_AVATAR.emoji,
                match: [
                    VALIDATORS.EMOJI_REGEX,
                    ERROR_MESSAGES.AUTH.INVALID_EMOJI
                ], 
            },
            backgroundColor: {
                type: String,
                required: [true, ERROR_MESSAGES.AUTH.MISSING_FIELDS],
                trim: true,
                uppercase: true,
                default: CONSTANTS.DEFAULT_AVATAR.backgroundColor,
                match: [
                    VALIDATORS.HEX_COLOR_REGEX,
                    ERROR_MESSAGES.AUTH.INVALID_COLOR
                ],
            },
        },
    },
    {
        timestamps:true,
    },
)

// Personalizamos los datos del usuario devueltos en formato JSON
userSchema.set('toJSON', {
    transform: (_, ret) => {

        // Convertimos el identificador de MongoDB en un string
        ret.id = ret._id.toString()

        // Eliminamos los campos internos de MongoDB y Mongoose
        delete ret._id
        delete ret.__v

        // Evitamos exponer el hash de la contraseña
        delete ret.password

        return ret
    },
})

// Hook que se ejecuta antes de guardar el usuario en la base de datos
// Se encarga de aplicar un hash a la contraseña si es nueva o ha cambiado
userSchema.pre('save', async function () {

    // Evitamos aplicar un nuevo hash si la contraseña no ha cambiado
    if (!this.isModified('password')) return;

    // Generamos un salt aleatorio con un factor 10
    const salt = await bcrypt.genSalt(10);

    // Sustituimos la contraseña original por su hash
    this.password = await bcrypt.hash(this.password, salt);
});

// Método de instancia para verificar la contraseña durante el login
userSchema.methods.matchPassword = async function (enteredPassword) {

    // Comparamos la contraseña introducida con el hash almacenado
    // Devuelve true si coincide o false si no coincide
    return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema)