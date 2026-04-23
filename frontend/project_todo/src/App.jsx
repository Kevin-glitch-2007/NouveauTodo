import { useState, useEffect } from "react"
import "./style.css"
import "./App.css"

import TodoInput from "./components/TodoInput"
import TodoList from "./components/TodoList"

function App() {

  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState("")
  const [filter, setFilter] = useState("All")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // ✅ Charger depuis backend (avec gestion d'erreur)
  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async (completedFilter = null) => {
    try {
      setLoading(true)
      let url = "http://localhost:5000/todos"
      if (completedFilter !== null) {
        url += `?completed=${completedFilter}`
      }
      const res = await fetch(url)
      if (!res.ok) throw new Error("Erreur lors du chargement")
      const data = await res.json()
      setTodos(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  /* =========================
     ➕ AJOUT TODO
  ========================= */
  const handleKeyDown = async (e) => {
    if (e.key === "Enter") {
      const trimmed = newTodo.trim()
      if (!trimmed) return

      try {
        const res = await fetch("http://localhost:5000/todos", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ 
            text: trimmed,
            completed: false 
          })
        })

        if (!res.ok) throw new Error("Erreur lors de la création")
        const data = await res.json()

        setTodos(prev => [...prev, data])
        setNewTodo("")
      } catch (err) {
        setError(err.message)
      }
    }
  }

  /* =========================
     🔄 TOGGLE (met à jour completed)
  ========================= */
  const toggleCompleted = async (id, currentCompleted) => {
    try {
      const res = await fetch(`http://localhost:5000/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ 
          completed: !currentCompleted 
        })
      })

      if (!res.ok) throw new Error("Erreur lors de la mise à jour")
      const updated = await res.json()

      setTodos(prev =>
        prev.map(todo =>
          todo._id === id ? updated : todo
        )
      )
    } catch (err) {
      setError(err.message)
    }
  }

  /* =========================
     ✏️ MODIFIER LE TEXTE (nouvelle fonction)
  ========================= */
  const updateTodoText = async (id, newText) => {
    if (!newText.trim()) return
    
    try {
      const res = await fetch(`http://localhost:5000/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ 
          text: newText.trim()
        })
      })

      if (!res.ok) throw new Error("Erreur lors de la modification")
      const updated = await res.json()

      setTodos(prev =>
        prev.map(todo =>
          todo._id === id ? updated : todo
        )
      )
    } catch (err) {
      setError(err.message)
    }
  }

  /* =========================
     🗑️ SUPPRIMER UNE TÂCHE (nouvelle fonction)
  ========================= */
  const deleteSingleTodo = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/todos/${id}`, {
        method: "DELETE"
      })

      if (!res.ok) throw new Error("Erreur lors de la suppression")
      
      setTodos(prev => prev.filter(todo => todo._id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  /* =========================
     ❌ CLEAR COMPLETED
  ========================= */
  const clearCompleted = async () => {
    try {
      const res = await fetch("http://localhost:5000/todos/completed", {
        method: "DELETE"
      })

      if (!res.ok) throw new Error("Erreur lors de la suppression")
      
      setTodos(prev => prev.filter(todo => !todo.completed))
    } catch (err) {
      setError(err.message)
    }
  }

  /* =========================
     🔎 FILTRE
  ========================= */
  const filteredTodos = () => {
    switch (filter) {
      case "Active":
        return todos.filter(todo => !todo.completed)
      case "Completed":
        return todos.filter(todo => todo.completed)
      default:
        return todos
    }
  }

  if (loading) {
    return <div className="back-noire" style={{ color: "white", display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>Chargement...</div>
  }

  return (
    <div className="back-noire">
      <div className="page">

        <div className="bg-top">
          <h2>T O D O ☀️</h2>
        </div>

        <div className="bg-bottom">
          <div className="cards-wrapper">

            {error && (
              <div style={{ color: "red", background: "white", padding: "10px", borderRadius: "5px", marginBottom: "10px" }}>
                Erreur : {error}
              </div>
            )}

            <TodoInput
              newTodo={newTodo}
              setNewTodo={setNewTodo}
              handleKeyDown={handleKeyDown}
            />

            <TodoList
              todos={todos}
              filteredTodos={filteredTodos()}
              toggleCompleted={toggleCompleted}
              updateTodoText={updateTodoText}
              deleteSingleTodo={deleteSingleTodo}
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