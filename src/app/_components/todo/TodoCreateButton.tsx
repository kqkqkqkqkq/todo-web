"use client";

export default function TodoCreateButton() {
  const createTodo = () => {};

  return (
    <div className="flex justify-center">
      <button
        onClick={createTodo}
        className="bg-primary py-2 transition w-4/5 flex justify-center items-center 
        gap-2 border-2 border-onCard cursor-pointer font-medium truncate text-onPrimary"
      >
        Create ToDo +
      </button>
    </div>
  );
}
