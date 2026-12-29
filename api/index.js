import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB } from './config/db.js'
import { errorHandler } from './middlewares/errorHandler.js'

// Inicializamos la aplicación de Express
const app = express()

// Obtenemos el puerto definido en las variables de entorno
const PORT = process.env.PORT

// Middlewares globales

// Permite recibir peticiones desde otros orígenes,
// como el frontend de nuestra aplicación
app.use(cors())

// Permite interpretar las peticiones con cuerpo en formato JSON
// y acceder a su contenido mediante req.body
app.use(express.json())

// Ruta para comprobar el estado de la API

// Cuando se recibe una petición GET en /api/health,
// devolvemos una respuesta para comprobar que la API está operativa
app.get('/api/health', (req, res) => {

    // Enviamos una respuesta en formato JSON con estado HTTP 200
    // indicando que el servicio está funcionando correctamente
    res.json({ ok: true, service: 'tripmath-arena-api' })
})

// Middleware final de errores

// Centraliza la gestión de los errores que se producen en la API
// y devuelve una respuesta con un formato común
// Se coloca después de todas las rutas y middlewares
app.use(errorHandler)

// Lanzamiento del servidor

const startServer = async () => {

    // Establecemos la conexión con la base de datos
    // antes de iniciar el servidor
    await connectDB()

    // Iniciamos el servidor en el puerto configurado
    // y comenzamos a escuchar peticiones HTTP
    app.listen(PORT, () => {
        console.log(`🚀 Lanzamiento completado, en orbita 🌍 http://localhost:${PORT}`)
    })
}

// Ejecutamos la función encargada de iniciar el servidor
startServer()