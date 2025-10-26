import { Link } from "react-router";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50">
      {/* Decorative circles */}
      <div
        aria-hidden
        className="absolute -left-10 -top-10 w-40 h-40 bg-orange-100 rounded-full opacity-60"
      />
      <div
        aria-hidden
        className="absolute right-6 top-24 w-28 h-28 bg-amber-100 rounded-full opacity-60"
      />

      <div className="max-w-[1440px] mx-auto px-6 py-20 grid grid-cols-1 items-center">
        {/* Text side */}
        <div className=" text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Manage support tickets without the chaos
          </h1>
          <p className="mt-6 text-slate-600">
            TicketApp helps your team create, track, and resolve issues quickly
            with a clean interface and powerful tools.
          </p>

          <div className="my-8 flex gap-4 justify-center">
            <Link
              to="/auth/login"
              className="px-5 py-3 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-300"
            >
              Login
            </Link>
            <Link
              to="/auth/signup"
              className="px-5 py-3 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-300"
            >
              Get Started
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="font-semibold">Organize</h3>
              <p className="mt-2 text-sm text-slate-500">
                Label, prioritize, and assign tickets easily.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="font-semibold">Collaborate</h3>
              <p className="mt-2 text-sm text-slate-500">
                Share updates with your team and track progress.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow">
              <h3 className="font-semibold">Report</h3>
              <p className="mt-2 text-sm text-slate-500">
                Analyze metrics and improve response time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
