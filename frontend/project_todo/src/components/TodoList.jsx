import { useState } from "react"
import TodoFooter from "./Todofooter.jsx"

function TodoList({
  todos,
  filteredTodos,
  toggleCompleted,
  updateTodoText,
  deleteSingleTodo,
  filter,
  setFilter,
  clearCompleted
}) {

  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState("")

  const startEdit = (todo) => {
    setEditingId(todo._id)
    setEditText(todo.text)
  }

  const saveEdit = async (id) => {
    await updateTodoText(id, editText)
    setEditingId(null)
    setEditText("")
  }

  const handleKeyDown = (e, id) => {
    if (e.key === "Enter") {
      saveEdit(id)
    }
    if (e.key === "Escape") {
      setEditingId(null)
    }
  }

  return (
    <div className="todo-card">

      {filteredTodos.map(todo => (
        <div key={todo._id} className="steps">
          <label>

            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleCompleted(todo._id, todo.completed)}
            />

            {editingId === todo._id ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={() => saveEdit(todo._id)}
                onKeyDown={(e) => handleKeyDown(e, todo._id)}
                autoFocus
                style={{
                  background: "#333",
                  color: "white",
                  border: "1px solid #3b82f6",
                  borderRadius: "4px",
                  padding: "4px 8px",
                  flex: 1
                }}
              />
            ) : (
              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  opacity: todo.completed ? 0.5 : 1,
                  cursor: "pointer",
                  flex: 1
                }}
                onDoubleClick={() => startEdit(todo)}
              >
                {todo.text}
              </span>
            )}

            <button
              onClick={() => deleteSingleTodo(todo._id)}
              style={{
                background: "transparent",
                border: "none",
                color: "#9ca3af",
                cursor: "pointer",
                fontSize: "16px",
                marginLeft: "8px"
              }}
            >
              ✕
            </button>

          </label>
        </div>
      ))}

      <TodoFooter
        todos={todos}
        filter={filter}
        setFilter={setFilter}
        clearCompleted={clearCompleted}
      />

    </div>
  )
}

export default TodoList