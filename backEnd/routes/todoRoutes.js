const express = require('express')
const router = express.Router()
const {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  deleteCompletedTodos
} = require('../controllers/todoController')

// Routes principales
router.get('/', getTodos)
router.get('/:id', getTodoById)
router.post('/', createTodo)
router.put('/:id', updateTodo)
router.delete('/:id', deleteTodo)
router.delete('/completed/all', deleteCompletedTodos)

module.exports = router