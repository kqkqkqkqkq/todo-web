import Header from "./_components/header/Header";
import ThemeToggle from "./_components/ThemeToggle";

export default function Home() {
  return (
    <main>
      <div>
        <Header />
        <ThemeToggle />
        {/* <h1 className="text-6xl text-primary">Text</h1> */}
      </div>
    </main>
  );
}
