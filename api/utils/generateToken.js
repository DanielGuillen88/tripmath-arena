import jwt from 'jsonwebtoken'

// Generar un token JWT asociado al identificador del usuario
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        // Algoritmo utilizado para firmar el token
        algorithm: 'HS256',

        // Tiempo de validez del token
        expiresIn: process.env.JWT_EXPIRES_IN || '30d'
    })
}

export default generateToken