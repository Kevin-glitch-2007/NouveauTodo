import { useState, useEffect } from 'react'
import { useTodos } from './hooks/useTodos'
import TodoInput from './components/ui/TodoInput'
import TodoList from './components/ui/TodoList'
import './style.css'
import './App.css'

function App() {
  // États locaux (UI seulement)
  const [newTodo, setNewTodo] = useState('')
  const [filter, setFilter] = useState('All')

  // Hook personnalisé pour la logique métier
  const {
    todos,
    loading,
    error,
    addTodo,
    toggleCompleted,
    updateTodoText,
    deleteTodo,
    clearCompleted
  } = useTodos()

  // Gestionnaire pour ajouter un todo
  const handleKeyDown = async (e) => {
    if (e.key === 'Enter') {
      const trimmed = newTodo.trim()
      if (!trimmed) return
      
      await addTodo(trimmed)
      setNewTodo('')  // Reset input
    }
  }

  // Filtrage des todos
  const getFilteredTodos = () => {
    switch (filter) {
      case 'Active':
        return todos.filter(todo => !todo.completed)
      case 'Completed':
        return todos.filter(todo => todo.completed)
      default:
        return todos
    }
  }

  const filteredTodos = getFilteredTodos()

  // Affichage du chargement
  if (loading) {
    return (
      <div className="back-noire" style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        color: 'white'
      }}>
        Chargement...
      </div>
    )
  }

  return (
    <div className="back-noire">
      <div className="page">
        <div className="bg-top">
          <h2>T O D O ☀️</h2>
        </div>

        <div className="bg-bottom">
          <div className="cards-wrapper">
            
            {/* Message d'erreur */}
            {error && (
              <div style={{
                color: 'red',
                background: 'white',
                padding: '10px',
                borderRadius: '5px',
                marginBottom: '10px'
              }}>
                Erreur : {error}
              </div>
            )}

            {/* Input */}
            <TodoInput
              newTodo={newTodo}
              setNewTodo={setNewTodo}
              handleKeyDown={handleKeyDown}
            />

            {/* Liste des todos */}
            <TodoList
              todos={todos}
              filteredTodos={filteredTodos}
              toggleCompleted={toggleCompleted}
              updateTodoText={updateTodoText}
              deleteTodo={deleteTodo}
              filter={filter}
              setFilter={setFilter}
              clearCompleted={clearCompleted}
            />

            <span className="drag-text">
              Drag and drop to reorder list
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App