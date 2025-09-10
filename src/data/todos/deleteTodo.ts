import { API_URL } from '@/config/config';
import { ApiResponse } from '@/schemas/apiResponse';
import { Todo } from '@/schemas/todo';

export const deleteTodo = async (id: string): Promise<ApiResponse<Todo>> => {
  try {
    const response = await fetch(`${API_URL}/todos/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      return { status: 'error', data: null };
    }

    return { status: 'success', data: null };
  } catch (error) {
    console.error('Failed to update todo:', error);
    return { status: 'error', data: null };
  }
};
