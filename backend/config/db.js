import mongoose from 'mongoose'

let isConnected = false

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ohayo_institute'
  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    })
    isConnected = true
    console.log(`[MongoDB Connected]: ${conn.connection.host}`)
  } catch (error) {
    isConnected = false
    console.warn(`[MongoDB Warning]: Unable to connect to MongoDB (${error.message}).`)
    console.warn(`[MongoDB Notice]: Running in fallback mode. The server will use default seeded data and log inquiries until MongoDB is connected.`)
  }
}

export const isDbConnected = () => isConnected
