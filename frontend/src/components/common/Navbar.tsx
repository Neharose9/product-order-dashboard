import { Menu } from "lucide-react";

type NavbarProps = {
  toggleSidebar: () => void;
};

export default function Navbar({ toggleSidebar }: NavbarProps) {
  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar}>
          <Menu size={24} />
        </button>

        <h2 className="text-xl font-semibold">
          Product & Order Dashboard
        </h2>
      </div>

   
    </header>
  );
}