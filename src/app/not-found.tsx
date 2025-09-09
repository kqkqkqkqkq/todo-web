import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col h-screen w-screen items-center justify-center">
      <h1 className="text-5xl font-bold text-onBackground">404</h1>
      <h3 className="text-1xl font-bold text-onBackground">
        Страница не найдена
      </h3>
      <Link href="/" className="text-onBackground underline ">
        На главную
      </Link>
    </div>
  );
}
