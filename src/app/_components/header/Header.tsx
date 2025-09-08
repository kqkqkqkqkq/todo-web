import BooksIcon from "@/components/icons/BooksIcon";

const Header = () => {
  return (
    <>
      <header className="w-100% h-18 bg-card">
        <div className="mx-auto flex items-center justify-between bg-amber-200 h-full px-4">
          <div className="flex items-end justify-between">
            <BooksIcon size={40} />
            <span className="text-foreground text-3xl pl-2 font-bold">ToDo</span>
          </div>

        </div>
      </header>
    </>
  );
};

export default Header;
