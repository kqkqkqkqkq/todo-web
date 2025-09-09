import BooksIcon from "@/components/icons/BooksIcon";
import ThemeToggle from "../ThemeToggle";

const Header = () => {
  return (
    <>
      <header className="w-100% h-18 bg-card">
        <div className="mx-auto flex items-center justify-between h-full px-4">
          <div className="flex items-end justify-between">
            <BooksIcon size={40} color="var(--onBackground)" />
            <span className="text-foreground text-3xl pl-2 font-bold text-onBackground">
              ToDo
            </span>
          </div>
          <ThemeToggle />
        </div>
      </header>
    </>
  );
};

export default Header;
