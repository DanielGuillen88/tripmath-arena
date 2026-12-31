import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB } from './config/db.js'
import { authRoutes } from './routes/index.js'
import { errorHandler } from './middlewares/errorHandler.js'

// Inicializar la aplicación de Express
const app = express()

// Obtener el puerto del servidor
const PORT = process.env.PORT

// Middlewares globales

// Permitir peticiones desde otros orígenes
app.use(cors())

// Interpretar peticiones con cuerpo en formato JSON
app.use(express.json())

// Comprobar el estado de la API
app.get('/api/health', (req, res) => {
    res.json({ ok: true, service: 'tripmath-arena-api' })
})

// Rutas de la API
app.use('/api/auth', authRoutes)

// Gestionar los errores de forma centralizada
app.use(errorHandler)

// Iniciar el servidor
const startServer = async () => {

    // Conectar con la base de datos
    await connectDB()

    // Escuchar peticiones HTTP
    app.listen(PORT, () => {
        console.log(`🚀 Lanzamiento completado, en órbita 🌍 http://localhost:${PORT}`)
    })
}

// Ejecutar el arranque del servidor
startServer()