export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <section className="w-full max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
          OpenIntel Collector
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950">
          MVP project foundation is ready.
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          The first development stage prepares the local Next.js frontend,
          FastAPI backend, PostgreSQL, Redis, and Docker Compose foundation.
        </p>
      </section>
    </main>
  );
}
