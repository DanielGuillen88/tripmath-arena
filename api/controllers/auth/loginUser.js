import User from '../../models/User.js'
import generateToken from '../../utils/generateToken.js'
import { VALIDATORS, ERROR_MESSAGES } from "@tripmath-arena/com"

// @desc    Iniciar sesión con teléfono y contraseña
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async ( req, res, next ) => {
    try{
        const { phone, password } = req.body

        // 1. comprobar que llega telefono y contraseña
        if ( !phone || !password ) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.MISSING_FIELDS)
        }

        // 2. Comprobar que la contraseña recibida es una cadena de texto
        if (!VALIDATORS.isValidString(password)) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_PASSWORD)
        }

        // 3. Normalizar y validar formato del telefono
        const normalizedPhone = VALIDATORS.normalizePhone(phone)

        if( !VALIDATORS.isValidPhone(normalizedPhone) ) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_PHONE)
        }

        // 4. Buscar usuario por telefono
        const user = await User.findOne({
            phone: normalizedPhone
        }).select('+password')

        // 5. Verificar que existe y coincide credenciales
        if (!user || !(await user.matchPassword(password)) ) {
            res.status(401)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_CREDENTIALS)
        }

        // 6. Respuesta completa con datos y token
        res.status(200).json({
            ...user.toJSON(),
            token: generateToken(user.id)
        })
    } catch (error) {
        next(error)
    }
}