import { ERROR_MESSAGES } from "@tripmath-arena/com"

// Centralizar y gestionar errores que se producen en la API
export const errorHandler = (err, req, res, next) => {

    // Comprobamos si existe un código de estado HTTP
    // y si es diferente de 200 (petición correcta) , asignamos 500 (error interno del servidor)
    const statusCode = res.statusCode && res.statusCode !== 200
        ? res.statusCode
        : 500

    // Enviamos una respuesta en formato JSON
    // con el código de estado HTTP correspondiente
    res.status(statusCode).json({

        // Mostramos el mensaje del error recibido
        // Si no existe, utilizamos el mensaje de error
        // interno del servidor definido en el paquete común
        error: err.message || ERROR_MESSAGES.COMMON.INTERNAL_SERVER_ERROR,

        // Incluimos la traza del error (stack) únicamente
        // cuando el entorno no es de producción
        // Esto facilita la depuración durante el desarrollo
        // y evita exponer la traza interna en producción
        ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
    })
}