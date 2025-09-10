import Header from './_components/header/Header';
import TodoList from './_components/todo/TodoList';

export default function Home() {
  return (
    <main>
      <div>
        <Header />
        <TodoList />
      </div>
    </main>
  );
}
