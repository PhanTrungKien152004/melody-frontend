function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <section className="w-full max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-lg sm:p-8">
        <p className="text-sm font-semibold tracking-widest text-primary-light uppercase">
          Melody
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Music Streaming Platform
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">
          Your music foundation, designed for focused listening and effortless
          discovery.
        </p>

        <div className="mt-8 rounded-lg border border-border bg-surface-elevated p-4 sm:p-6">
          <p className="text-sm leading-6 text-muted">
            Tailwind utilities and Melody semantic design tokens are ready.
          </p>
          <button
            className="mt-6 rounded-md bg-primary px-4 py-2.5 font-semibold text-foreground transition-colors hover:bg-primary-hover"
            type="button"
          >
            Explore Melody
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;
