const Todo = require('../models/Todo')

// ✅ GET /todos - Récupérer toutes les tâches (avec filtre)
const getTodos = async (req, res) => {
  try {
    const { completed } = req.query
    
    let filter = {}
    if (completed !== undefined) {
      filter.completed = completed === 'true'
    }
    
    const todos = await Todo.find(filter).sort({ createdAt: -1 })
    res.status(200).json(todos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// ✅ GET /todos/:id - Récupérer une tâche spécifique
const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id)
    if (!todo) {
      return res.status(404).json({ error: 'Todo non trouvé' })
    }
    res.status(200).json(todo)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// ✅ POST /todos - Créer une tâche
const createTodo = async (req, res) => {
  try {
    const { text, completed = false } = req.body
    
    if (!text || text.trim() === '') {
      return res.status(400).json({ error: 'Le texte est requis' })
    }
    
    const newTodo = new Todo({
      text: text.trim(),
      completed
    })
    
    await newTodo.save()
    res.status(201).json(newTodo)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// ✅ PUT /todos/:id - Mettre à jour une tâche
const updateTodo = async (req, res) => {
  try {
    const { text, completed } = req.body
    const todo = await Todo.findById(req.params.id)
    
    if (!todo) {
      return res.status(404).json({ error: 'Todo non trouvé' })
    }
    
    if (text !== undefined) todo.text = text.trim()
    if (completed !== undefined) todo.completed = completed
    
    await todo.save()
    res.status(200).json(todo)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// ✅ DELETE /todos/:id - Supprimer une tâche
const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id)
    if (!todo) {
      return res.status(404).json({ error: 'Todo non trouvé' })
    }
    res.status(200).json({ message: 'deleted' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// 🗑️ DELETE /todos/completed - Supprimer toutes les tâches complétées
const deleteCompletedTodos = async (req, res) => {
  try {
    const result = await Todo.deleteMany({ completed: true })
    res.status(200).json({ 
      message: 'deleted', 
      count: result.deletedCount 
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  deleteCompletedTodos
}