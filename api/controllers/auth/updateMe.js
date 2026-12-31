import User from '../../models/User.js'
import { VALIDATORS, ERROR_MESSAGES } from '@tripmath-arena/com'

// @desc    Actualizar el perfil del usuario autenticado
// @route   PUT /api/auth/me
// @access  Private
export const updateMe = async (req, res, next) => {
    try {
        const { name, email, phone, avatar } = req.body

        // 1.usuario autenticado
        const user = req.user

        // 2. validar nombre
        if (!VALIDATORS.isValidFullName(name)) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_NAME)
        }

        // 3. validar telefono
        const normalizedPhone = VALIDATORS.normalizePhone(phone)

        if (!VALIDATORS.isValidPhone(normalizedPhone)) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_PHONE)
        }

        // 4. validar email
        if (!VALIDATORS.isValidEmail(email)) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_EMAIL)
        }

        const normalizedEmail = email.trim().toLowerCase()

        // 5. validar avatar
        if (!VALIDATORS.isValidEmoji(avatar?.emoji)) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_EMOJI)
        }

        if (!VALIDATORS.isValidHexColor(avatar?.backgroundColor)) {
            res.status(400)
            throw new Error(ERROR_MESSAGES.AUTH.INVALID_COLOR)
        }

        // 6. comprobar cambios telefono y evitar duplicados
        if (normalizedPhone !== user.phone) {
            const phoneExists = await User.exists({
                phone: normalizedPhone,
                _id: { $ne: user._id }
            })

            if (phoneExists) {
                res.status(409)
                throw new Error(ERROR_MESSAGES.AUTH.PHONE_ALREADY_EXISTS)
            }
        }

        // 7. comprobar cambios email y evitar duplicados
        if (normalizedEmail !== user.email) {
            const emailExists = await User.exists({
                email: normalizedEmail,
                _id: { $ne: user._id }
            })

            if (emailExists) {
                res.status(409)
                throw new Error(ERROR_MESSAGES.AUTH.EMAIL_ALREADY_EXISTS)
            }
        }

        // 8. recopilacion
        user.name = name.trim()
        user.phone = normalizedPhone
        user.email = normalizedEmail
        user.avatar = {
            emoji: avatar.emoji.trim(),
            backgroundColor: avatar.backgroundColor.trim().toUpperCase()
        }

        // 9. guardar los cambios
        await user.save()

        // 10. devolver usuario actualizado
        res.status(200).json(user.toJSON())

    } catch (error) {
        next(error)
    }
}