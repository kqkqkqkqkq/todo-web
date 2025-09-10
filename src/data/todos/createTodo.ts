import { API_URL } from "@/config/config";
import { ApiResponse } from "@/schemas/apiResponse";
import { Todo } from "@/schemas/todo";

export const createTodo = async (
  todo: Omit<Todo, "id">
): Promise<ApiResponse<Todo>> => {
  try {
    const response = await fetch(`${API_URL}/todos`, {
      method: "POST",

      
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    });

    if (!response.ok) {
      return { status: "error", data: null };
    }

    const newTodo: Todo = await response.json();
    return { status: "success", data: newTodo };
  } catch (error) {
    console.error("Failed to create todo:", error);
    return { status: "error", data: null };
  }
};
