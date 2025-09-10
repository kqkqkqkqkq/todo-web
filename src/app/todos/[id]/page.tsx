import Header from "@/app/_components/header/Header";
import { fetchTodo } from "@/data/todos/fetchTodo";
import TodoDetailContent from "./_components/TodoDetailContent";

export default async function TodoDetail(props: PageProps<"/todos/[id]">) {
  const params = await props.params;
  const id = Number(params.id);
  const { status, data: todo } = await fetchTodo(id);

  if (status === "error" || !todo) {
    return <p>Failed to load todo</p>;
  }

  return (
    <main>
      <div>
        <Header />
        <TodoDetailContent todo={todo} />
      </div>
    </main>
  );
}
