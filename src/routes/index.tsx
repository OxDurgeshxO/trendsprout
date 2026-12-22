import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-dvh bg-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-lg font-bold text-white">
              S
            </span>
            <span className="text-lg font-bold tracking-tight text-gray-900">
              TrendSprout
            </span>
          </div>
          <nav className="hidden items-center gap-8 sm:flex">
            <a
              href="#features"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              How it works
            </a>
          </nav>
          <Link
            to="/dashboard"
            className="rounded-full bg-emerald-700 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-800 hover:shadow-md active:scale-95"
          >
            Open Studio
          </Link>
        </div>
      </header>

      <main>
      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:pt-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white" />
        <div className="mx-auto max-w-6xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            For TikTok creators &amp; brands
          </div>
          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
            Never stare at a blank{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-emerald-700 bg-clip-text text-transparent">
              caption box
            </span>{" "}
            again.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
            Type your niche and get a matching video concept, caption and hashtag
            set. TrendSprout is a free portfolio demo that uses Google Gemini.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              to="/dashboard"
              className="inline-flex w-full items-center justify-center rounded-full bg-emerald-700 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-emerald-800 hover:shadow-xl active:scale-95 sm:w-auto"
            >
              Launch Studio Demo
              <svg
                className="ml-2 h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center rounded-full border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm transition-all hover:bg-gray-50 active:scale-95 sm:w-auto"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
              Features
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything for{" "}
              <span className="text-emerald-700">one TikTok post</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-gray-600">
              Each set keeps the video idea, caption and hashtags on the same
              theme.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:border-emerald-200 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl transition-colors group-hover:bg-emerald-100">
                  {f.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-gray-50 px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
              How it works
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              From niche to post ideas in three steps
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={i} className="relative text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-2xl font-bold text-white shadow-lg">
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className="absolute left-[calc(50%+3rem)] top-8 hidden h-0.5 w-[calc(100%-6rem)] bg-emerald-200 md:block" />
                )}
                <h3 className="text-xl font-semibold text-gray-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-emerald-700 to-emerald-800 px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Try it with your niche
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-emerald-100">
            No account needed. If live AI is unavailable, you will see example
            content instead.
          </p>
          <div className="mt-10">
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-semibold text-emerald-700 shadow-lg transition-all hover:bg-emerald-50 hover:shadow-xl active:scale-95"
            >
              Open Free Demo Studio
              <svg
                className="ml-2 h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-700 text-xs font-bold text-white">
              S
            </span>
            <span className="text-sm font-semibold text-gray-900">
              TrendSprout
            </span>
          </div>
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} TrendSprout. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: "✍️",
    title: "Smart Captions",
    description:
      "Captions written for your niche, audience and tone, with an opening hook and a call to action.",
  },
  {
    icon: "🎬",
    title: "Video Concepts",
    description:
      "A hook, on-screen text and a timed scene breakdown for each idea.",
  },
  {
    icon: "#️⃣",
    title: "Hashtag Sets",
    description:
      "Hashtags grouped into broad, mid-size and niche tiers.",
  },
  {
    icon: "🎯",
    title: "Niche Targeting",
    description:
      "Type any niche, or start from a preset such as fashion, fitness, gaming, travel, food or tech.",
  },
  {
    icon: "⚡",
    title: "Copy in One Click",
    description:
      "Copy a caption or a full set of hashtags straight to your clipboard.",
  },
  {
    icon: "📥",
    title: "Export Scripts",
    description:
      "Download your sets as a Markdown file. Your latest results stay in this browser.",
  },
];

const steps = [
  {
    title: "Enter your niche",
    description:
      "Tell us what you create about — beauty, fitness, gaming, travel, or anything else. Be as specific as you like.",
  },
  {
    title: "AI generates your content",
    description:
      "Get a complete content set: a catchy caption, a video concept with hook, and a curated list of hashtags.",
  },
  {
    title: "Edit and post",
    description:
      "Treat it as a first draft: change it to sound like you, or generate again.",
  },
];
