const express = require('express')
const cors = require('cors')
const connectDB = require('./config/database')
const todoRoutes = require('./routes/todoRoutes')

const app = express()
const PORT = process.env.PORT || 5000

// Connexion à MongoDB
connectDB()

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/todos', todoRoutes)

// Route de test
app.get('/', (req, res) => {
  res.json({ message: 'API Todo List - Bienvenue!' })
})

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' })
})

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`)
})