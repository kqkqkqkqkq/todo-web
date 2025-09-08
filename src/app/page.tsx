import ThemeToggle from "./_components/ThemeToggle";

export default function Home() {
  return (
    <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
      <ThemeToggle />
      {/* <div className="w-64 h-32 bg-primary rounded-lg flex items-center justify-center"> */}
        {/* <p className="text-onPrimary font-bold">Primary Box</p> */}
      {/* </div> */}
      <h1 className="text-6xl text-primary">Text</h1>
      {/* <p style={{ color: "var(--primary)" }}>Text</p> */}
    </main>
  );
}
