import mongoose from 'mongoose'

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`3️⃣... 2️⃣... 1️⃣... Lanzamiento base de datos MongoDB 🚀 ${conn.connection.host}`) 
    } catch (error) {
        console.error(`💥 Fallo base de Datos MongoDB 💥 ${error.message}`)
        process.exit(1)
    }
}