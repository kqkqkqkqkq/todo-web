import { API_URL } from "@/config/config";
import { ApiResponse } from "@/schemas/apiResponse";
import { Todo } from "@/schemas/todo";

export const updateTodo = async (
  id: number,
  updates: Todo
): Promise<ApiResponse<Todo>> => {
  try {
    const response = await fetch(`http://localhost:8080/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) {
      return { status: "error", data: null };
    }

    const todo: Todo = await response.json();
    return { status: "success", data: todo };
  } catch (error) {
    console.error("Failed to update todo:", error);
    return { status: "error", data: null };
  }
};
