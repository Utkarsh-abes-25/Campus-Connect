import 'dotenv/config'
import mongoose from 'mongoose'
import app from './app.js'

const port = process.env.PORT || 5000

try {
  if (process.env.MONGO_URI) await mongoose.connect(process.env.MONGO_URI)
  app.listen(port, () => console.log(`CampusConnect API listening on port ${port}`))
} catch (error) {
  console.error(`Database connection failed: ${error.message}`)
  process.exit(1)
}