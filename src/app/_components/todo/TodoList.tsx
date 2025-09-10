'use client';

import { fetchTodos } from '@/data/todos/fetchTodos';
import TodoCard from './TodoCard';
import TodoCreateButton from './TodoCreateButton';
import { useEffect, useState } from 'react';
import { Todo } from '@/schemas/todo';

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    fetchTodos().then(({ status, data }) => {
      if (status === 'success' && data) setTodos(data);
    });
  }, []);

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="max-w-screen max-h-screen px-16 space-y-2 overflow-y-auto mt-8">
      {todos.map((todo) => (
        <TodoCard key={todo.id} todo={todo} onDelete={handleDelete} />
      ))}
      <TodoCreateButton />
    </div>
  );
}
