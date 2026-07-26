// Interface untuk data Todo
interface Todo {
  id: number;
  text: string;
  selesai: boolean;
}

// Interface untuk props
interface TodoListProps {
  todos: Todo[];
  hapusTodo: (id: number) => void;
  toggleSelesai: (id: number) => void;
}

function TodoList({
  todos,
  hapusTodo,
  toggleSelesai,
}: TodoListProps) {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <div
          className="todo-item"
          key={todo.id}
        >
          <span
            className={todo.selesai ? "selesai" : ""}
          >
            {todo.text}
          </span>

          <div className="todo-action">
            <button
              className="done-btn"
              onClick={() => toggleSelesai(todo.id)}
            >
              {todo.selesai ? "↩" : "✔"}
            </button>

            <button
              className="delete-btn"
              onClick={() => hapusTodo(todo.id)}
            >
              🗑
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodoList;