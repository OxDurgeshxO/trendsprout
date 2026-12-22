import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { createDemoSession } from "~/lib/auth";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();

  const handleDemoSignup = () => {
    createDemoSession("New Creator", "creator@trendsprout.ai");
    navigate({ to: "/dashboard", replace: true });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <nav className="flex items-center justify-between px-6 py-4 sm:px-10">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-lg font-bold text-white shadow-md shadow-emerald-500/20">
            S
          </span>
          <span className="text-lg font-bold tracking-tight text-gray-900">
            TrendSprout
          </span>
        </Link>
      </nav>
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm rounded-2xl border border-gray-200/80 bg-white p-8 shadow-xl shadow-slate-200/50 backdrop-blur-sm">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Start creating
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Open the demo workspace to try TrendSprout.
          </p>

          <button
            type="button"
            onClick={handleDemoSignup}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-500/20 transition-all hover:bg-emerald-800 active:scale-[0.98]"
          >
            <span>🚀</span> Instant Demo Workspace
          </button>
          <p className="mt-2 text-center text-xs text-emerald-700 font-medium">
            This is a demo, so there are no accounts or passwords. Results are saved in this browser. What you type is sent to Google Gemini to generate them.
          </p>
        </div>
      </main>
    </div>
  );
}
