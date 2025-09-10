'use client';

import { createTodo } from '@/data/todos/createTodo';
import { Todo } from '@/schemas/todo';
import { useRouter } from 'next/navigation';

export default function TodoCreateButton() {
  const defaultTodo: Omit<Todo, 'id'> = {
    title: '',
    description: '',
    isCompleted: false,
  };
  const router = useRouter();

  const handleCreate = async () => {
    const { status, data } = await createTodo(defaultTodo);

    if (status === 'success' && data) {
      router.push(`/todos/${data.id}`);
    } else {
      console.error('Failed to create todo');
    }
  };

  return (
    <div className="flex justify-center">
      <button
        onClick={handleCreate}
        className="bg-primary py-2 transition w-4/5 flex justify-center items-center 
        gap-2 border-2 border-onCard cursor-pointer font-medium truncate text-onPrimary"
      >
        Create ToDo +
      </button>
    </div>
  );
}
