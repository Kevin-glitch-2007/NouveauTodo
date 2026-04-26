import TodoItem from './TodoItem'
import TodoFooter from './TodoFooter'

function TodoList({
  todos,
  filteredTodos,
  toggleCompleted,
  updateTodoText,
  deleteTodo,
  filter,
  setFilter,
  clearCompleted
}) {
  return (
    <div className="todo-card">
      {filteredTodos.map(todo => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggle={toggleCompleted}
          onUpdateText={updateTodoText}
          onDelete={deleteTodo}
        />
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