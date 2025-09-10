'use client';

import { Todo } from '@/schemas/todo';
import EditableTextField from './EditableTextField';
import BackButton from './BackButton';
import { updateTodo } from '@/data/todos/updateTodo';

interface TodoDetailContentProps {
  todo: Todo;
}

export default function TodoDetailContent({ todo }: TodoDetailContentProps) {
  const handleTitleSave = async (newTitle: string) => {
    const updatedTodo = { ...todo, title: newTitle };
    const { status, data } = await updateTodo(todo.id, updatedTodo);

    if (status === 'error' || !data) {
    }
  };

  const handleDescriptionSave = async (newDescription: string) => {
    const updatedTodo = { ...todo, description: newDescription };
    const { status, data } = await updateTodo(todo.id, updatedTodo);

    if (status === 'error' || !data) {
    }
  };

  return (
    <div className="max-w-screen max-h-screen flex flex-col gap-8 pt-2">
      <div className="flex justify-center gap-8">
        <BackButton color="var(--onBackground)" className="w-12 h-12" />
        <EditableTextField
          value={todo.title !== '' ? todo.title : `Заметка ${todo.id}`}
          onSave={(title) => {
            handleTitleSave(title);
          }}
        />
      </div>
      <EditableTextField
        className="w-80% mx-12"
        value={todo.description}
        onSave={(description) => {
          handleDescriptionSave(description);
        }}
      />
    </div>
  );
}
