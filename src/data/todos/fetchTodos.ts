import { API_URL } from "@/config/config";
import { ApiResponse } from "@/schemas/apiResponse";
import { Todo } from "@/schemas/todo";

export const fetchTodos = async (): Promise<ApiResponse<Todo[]>> => {
  try {
    const response = await fetch(`http://localhost:8080/todos`, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      return { status: "error", data: null };
    }

    const todos: Todo[] = await response.json();
    return { status: "success", data: todos };
  } catch (error) {
    console.error("Failed to fetch todos:", error);
    return { status: "error", data: null };
  }
};
