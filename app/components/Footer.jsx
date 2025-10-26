import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-[1440px] mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-orange-600 text-white flex items-center justify-center rounded font-bold">
            TI
          </div>
          <div>
            <div className="font-semibold">TicketIn</div>
            <div className="text-xs text-slate-500">
              © {new Date().getFullYear()} TicketIn. All rights reserved.
            </div>
          </div>
        </div>
        <nav className="flex gap-4 text-sm text-slate-600">
          <Link to="/">Home</Link>
          <Link to="/auth/login">Login</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>
      </div>
    </footer>
  );
}
