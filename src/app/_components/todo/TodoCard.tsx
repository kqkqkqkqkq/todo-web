"use client";

import BookmarkFilledIcon from "@/components/icons/BookmarkFilledIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import WarnIcon from "@/components/icons/WarnIcon";
import Checkbox from "@/components/ui/checkbox";
import IconButton from "@/components/ui/icon-button";
import { deleteTodo } from "@/data/todos/deleteTodo";
import { updateTodo } from "@/data/todos/updateTodo";
import { Todo } from "@/schemas/todo";
import Link from "next/link";
import { useState } from "react";

interface TodoCardProps {
  todo: Todo;
  onDelete: (id: number) => void;
}

export default function TodoCard({ todo, onDelete }: TodoCardProps) {
  const [currentTodo, setCurrentTodo] = useState(todo);

  const handleToggle = async (checked: boolean) => {
    const updatedTodo = { ...currentTodo, isCompleted: checked };

    setCurrentTodo(updatedTodo);

    const { status, data } = await updateTodo(todo.id, updatedTodo);

    if (status === "error" || !data) {
      setCurrentTodo(todo);
    }
  };

  const isWarning = false;

  const handleClick = async () => {};
  const handleDelete = async () => {
    const { status } = await deleteTodo(todo.id);
    if (status === "success" && onDelete) {
      onDelete(todo.id);
    }
  };

  return (
    <div className="flex justify-center gap-2">
      {isWarning ? (
        <IconButton
          icon={<WarnIcon className="bg-red-600 w-8 h-8" />}
          onClick={handleClick}
          className="animate-pulse"
        />
      ) : (
        <div className="w-8 h-8" />
      )}
      <div className="bg-card py-2 transition hover:bg-card/70 w-4/5 flex gap-2 border-2 border-onCard p-2">
        <Checkbox checked={todo.isCompleted} onChange={handleToggle} />
        <Link href={`/todos/${todo.id}`} className="w-7/8">
          <p
            className={`font-medium truncate ${
              currentTodo.isCompleted ? "line-through text-gray-500" : "text-onCard"
            }`}
          >
            {todo.title}
          </p>
        </Link>
        {/* <IconButton
          icon={<BookmarkFilledIcon className="bg-red-600 w-5 h-5" />}
          onClick={handleClick}
        ></IconButton> */}
      </div>
      <IconButton
        icon={<TrashIcon className="w-8 h-8" />}
        onClick={handleDelete}
      />
    </div>
  );
}
