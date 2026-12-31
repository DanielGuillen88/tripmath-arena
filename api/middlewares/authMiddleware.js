import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import User from '../models/User.js'
import { ERROR_MESSAGES } from '@tripmath-arena/com'

// Centralizamos la autenticacion del usuario y protegemos rutas privadas
export const requireAuth = async (req, res, next) => {
    try{
        // 1. obtenemos la cabecera de authorization
        const authorization = req.headers.authorization;

        // comprobamos que existe y utiliza formato bearer
        if (!authorization || !authorization.startsWith('Bearer ')) {
            res.status(401);
            throw new Error(ERROR_MESSAGES.AUTH.NOT_AUTHORIZED)
        }

        // 2. Extraer el token eliminando el prefijo
        const token = authorization.slice(7).trim()

        if (!token) {
            res.status(401)
            throw new Error(ERROR_MESSAGES.AUTH.NOT_AUTHORIZED_TOKEN)
        }

        // 3. Comprobar en servidor disponibilidad clave secreta
        if (!process.env.JWT_SECRET) {
            res.status(500)
            throw new Error(ERROR_MESSAGES.COMMON.INTERNAL_SERVER_ERROR) 
        }

        // 4. Verificar la firma y validez del token
        let decoded

        try {
            // recibimos contenido
            decoded = jwt.verify(token, process.env.JWT_SECRET)
        } catch {
            // Error por no valido, caducado o manipulado
            res.status(401)
            throw new Error(ERROR_MESSAGES.AUTH.NOT_AUTHORIZED_TOKEN)
        }

        // 5. Validar en mongoose identificador del usuario
        if (!mongoose.isObjectIdOrHexString(decoded?.id)){
            res.status(401)
            throw new Error(ERROR_MESSAGES.AUTH.NOT_AUTHORIZED_TOKEN)
        }

        // 6. Buscar al usuario en la base de datos asociado al token
        const user = await User.findById(decoded.id)

        // Comprobar que existe usuario
        if (!user) {
            res.status(401)
            throw new Error(ERROR_MESSAGES.AUTH.USER_NOT_FOUND)
        }

        // 7. Incorporar usuario a la peticion para siguiente controlador
        req.user = user

        // 8 . Si todo ok, continuamos con controlador
        next()

    } catch (error) {
        // pasamos gestion al middleware global errorHandler
        next(error)
    }
}