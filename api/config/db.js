import mongoose from 'mongoose'

export const connectDB = async () => {
    try {
        // Establecemos la conexión con URI definida en las variables de entorno (.env)
        // await espera a que se complete la conexión antes de continuar
        const conn = await mongoose.connect(process.env.MONGO_URI)

        // Si la conexión se realiza correctamente, mostramos mensaje de confirmacion
        console.log(`3️⃣... 2️⃣... 1️⃣... Lanzamiento base de datos MongoDB 🚀 ${conn.connection.host}`)

    } catch (error) {
        // Si se produce un error durante la conexión, mostramos mensaje
        console.error(`💥 Fallo base de Datos MongoDB 💥 ${error.message}`)

        // Finalizamos el proceso de Node.js con código de salida 1,
        // Evitamos iniciar la API sin conexión a la base de datos
        process.exit(1)
    }
}