import generateToken from '../../utils/generateToken.js';
import User from '../../models/User.js';
import { ERROR_MESSAGES, VALIDATORS, CONSTANTS } from '@tripmath-arena/com'

// @desc    Registrar un nuevo usuario
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res, next) => {
  try {
    const {
        name,
        email,
        phone,
        avatar = CONSTANTS.DEFAULT_AVATAR,
        password
    } = req.body;

    // 1. todos los campos obligatorios
    // if (!name || !email || !phone || !password) {
    //     res.status(400)
    //     throw new Error(ERROR_MESSAGES.AUTH.MISSING_FIELDS)
    // }

    // 2. validar usarname
    if ( !VALIDATORS.isValidFullName(name) ) {
        res.status(400)
        throw new Error(ERROR_MESSAGES.AUTH.INVALID_NAME)
    }

    // 3. validar telefono
    const normalizedPhone = VALIDATORS.normalizePhone(phone)

    if ( !VALIDATORS.isValidPhone(normalizedPhone) ) {
        res.status(400)
        throw new Error(ERROR_MESSAGES.AUTH.INVALID_PHONE)
    }

    // 4. validar correo
    if ( !VALIDATORS.isValidEmail(email) ) {
        res.status(400)
        throw new Error(ERROR_MESSAGES.AUTH.INVALID_EMAIL)
    }

    const normalizedEmail = email.trim().toLowerCase()

    // 5. validar avatar
    if ( !VALIDATORS.isValidEmoji(avatar?.emoji) ) {
        res.status(400)
        throw new Error(ERROR_MESSAGES.AUTH.INVALID_EMOJI)
    }

    if ( !VALIDATORS.isValidHexColor(avatar?.backgroundColor) ) {
        res.status(400)
        throw new Error(ERROR_MESSAGES.AUTH.INVALID_COLOR)
    }

    // 6. validar password
    if ( !VALIDATORS.isValidPassword(password) ) {
        res.status(400)
        throw new Error(ERROR_MESSAGES.AUTH.INVALID_PASSWORD)
    }

    // 7. evitar telefono o email duplicado
    const phoneExists = await User.exists({
        phone: normalizedPhone
    })

    if (phoneExists) {
        res.status(409)
        throw new Error(ERROR_MESSAGES.AUTH.PHONE_ALREADY_EXISTS)
    }

    const emailExists = await User.exists({
        email: normalizedEmail
    })

    if (emailExists) {
        res.status(409)
        throw new Error(ERROR_MESSAGES.AUTH.EMAIL_ALREADY_EXISTS)
    }

    // No necesitamos utilizar bcrypt en el controlador, porque nuestro modelo ya se encarga de ello.
    // const hashedPassword = await bcrypt.hash(password, 10);

    // 8. crear usuario
    const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        phone: normalizedPhone,
        avatar: {
            emoji: avatar.emoji.trim(),
            backgroundColor: avatar.backgroundColor.trim().toLowerCase()
        },
        // password: hashedPassword,
        password
    })

    // 9. Respuesta completa con datos y token
    res.status(201).json({
        ...user.toJSON(),
        token: generateToken(user.id)
    })
  } catch (error) {
    next(error)
  }
}