import { API_URL } from '@/config/config';
import { ApiResponse } from '@/schemas/apiResponse';
import { Todo } from '@/schemas/todo';

export const fetchTodo = async (id: string): Promise<ApiResponse<Todo>> => {
  try {
    const response = await fetch(`${API_URL}/todos/${id}`, {
      method: 'GET',
      cache: 'no-store',
    });

    if (!response.ok) {
      return { status: 'error', data: null };
    }

    const todo: Todo = await response.json();
    return { status: 'success', data: todo };
  } catch (error) {
    console.error('Failed to fetch todos:', error);
    return { status: 'error', data: null };
  }
};
