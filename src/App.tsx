import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

// Interface untuk data Todo
interface Todo {
  id: number;
  text: string;
  selesai: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: 1,
      text: "Belajar React",
      selesai: false,
    },
  ]);

  const tambahTodo = (text: string): void => {
    const todoBaru: Todo = {
      id: Date.now(),
      text: text,
      selesai: false,
    };

    setTodos([...todos, todoBaru]);
  };

  const hapusTodo = (id: number): void => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  const toggleSelesai = (id: number): void => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              selesai: !todo.selesai,
            }
          : todo
      )
    );
  };

  const tugasAktif = todos.filter(
    (todo) => !todo.selesai
  ).length;

  return (
    <div className="container">
      <div className="todo-wrapper">
        <Header />

        <TodoForm
          tambahTodo={tambahTodo}
        />

        <div className="task-info">
          <p>🌸 Tugas Aktif</p>

          <h2>{tugasAktif}</h2>
        </div>

        <TodoList
          todos={todos}
          hapusTodo={hapusTodo}
          toggleSelesai={toggleSelesai}
        />
      </div>
    </div>
  );
}

export default App;