import { useState } from "react";

// Interface untuk props
interface TodoFormProps {
  tambahTodo: (text: string) => void;
}

function TodoForm({ tambahTodo }: TodoFormProps) {
  const [input, setInput] = useState<string>("");

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ): void => {
    e.preventDefault();

    if (input.trim() === "") return;

    tambahTodo(input);

    setInput("");
  };

  return (
    <form
      className="todo-form"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder="Masukkan tugas..."
        value={input}
        onChange={(
          e: React.ChangeEvent<HTMLInputElement>
        ) => setInput(e.target.value)}
      />

      <button type="submit">
        Tambah
      </button>
    </form>
  );
}

export default TodoForm;