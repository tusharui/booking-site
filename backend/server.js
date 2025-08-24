import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import reservationRouter from './routes/reservationRoutes.js'

const app = express()
const port = process.env.PORT || 4000

// Connect to MongoDB
connectDB()

// Allow requests from your frontend
app.use(cors({
  origin: '*' // ✅ Make sure this matches your frontend port
}))

app.use(express.json()) // ✅ Enable JSON parsing

// Routes
app.use('/api/reservations', reservationRouter)

// Default route
app.get('/', (req, res) => {
  res.send("API working")
})

// Start server
app.listen(port, () => {
  console.log("Server started on Port " + port)
})
