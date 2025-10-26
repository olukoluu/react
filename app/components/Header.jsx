import { Link } from "react-router";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-[1440px] mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange-600 text-white flex items-center justify-center rounded-lg font-bold text-lg">
            TI
          </div>
          <span className="font-semibold text-lg">TicketIn</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            to="/auth/login"
            className="text-slate-700 text-sm hover:underline focus:outline-none focus:ring-2 focus:ring-orange-300 rounded"
          >
            Login
          </Link>
          <Link
            to="/auth/signup"
            className="px-4 py-2 text-sm bg-orange-600 text-white rounded shadow hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-300"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}
