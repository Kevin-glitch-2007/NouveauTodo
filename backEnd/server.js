const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.log(err))

const TodoSchema = new mongoose.Schema({
  text: String,
  completed: Boolean
})

const Todo = mongoose.model("Todo", TodoSchema)

// ============================================
// 📌 GET /todos - Récupérer toutes les tâches
// 📌 GET /todos?completed=true|false - Avec filtre
// ============================================
app.get("/todos", async (req, res) => {
  try {
    const { completed } = req.query
    
    let filter = {}
    if (completed !== undefined) {
      filter.completed = completed === 'true'
    }
    
    const todos = await Todo.find(filter)
    res.json(todos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============================================
// 📌 GET /todos/:id - Récupérer une tâche spécifique
// ============================================
app.get("/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id)
    if (!todo) {
      return res.status(404).json({ error: "Todo non trouvé" })
    }
    res.json(todo)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============================================
// 📌 POST /todos - Créer une tâche
// Entrée : { "text": "string", "completed": false }
// ============================================
app.post("/todos", async (req, res) => {
  try {
    const { text, completed = false } = req.body
    
    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Le texte est requis" })
    }
    
    const newTodo = new Todo({
      text: text.trim(),
      completed: completed
    })

    await newTodo.save()
    res.status(201).json(newTodo)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============================================
// 📌 PUT /todos/:id - Mettre à jour une tâche
// Entrée : { "text": "string", "completed": true/false }
// ============================================
app.put("/todos/:id", async (req, res) => {
  try {
    const { text, completed } = req.body
    
    const todo = await Todo.findById(req.params.id)
    if (!todo) {
      return res.status(404).json({ error: "Todo non trouvé" })
    }
    
    // Mise à jour des champs fournis
    if (text !== undefined) todo.text = text
    if (completed !== undefined) todo.completed = completed
    
    await todo.save()
    res.json(todo)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============================================
// 📌 DELETE /todos/:id - Supprimer une tâche spécifique
// ============================================
app.delete("/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id)
    if (!todo) {
      return res.status(404).json({ error: "Todo non trouvé" })
    }
    res.json({ message: "deleted" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============================================
// 🗑️ DELETE /todos/completed - Supprimer toutes les tâches complétées
// (Optionnel - gardé pour compatibilité)
// ============================================
app.delete("/todos/completed", async (req, res) => {
  try {
    const result = await Todo.deleteMany({ completed: true })
    res.json({ message: "deleted", count: result.deletedCount })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.listen(5000, () => {
  console.log("Serveur lancé sur http://localhost:5000")
})