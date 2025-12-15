import mongoose from 'mongoose'

export async function connectDB() {
  try {
    await mongoose.connect(process.env.DB_CONNECTION_STRING!)
    console.log('MongoDB connected')
  } catch (error) {
    console.error('MongoDB connection failed', error)
    process.exit(1)
  }
}