function HomePage() {
  return (
    <section className="mx-auto max-w-5xl" aria-labelledby="home-heading">
      <p className="text-sm font-semibold tracking-widest text-primary-light uppercase">Melody</p>
      <h1 id="home-heading" className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Home
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
        Discover music from a routing foundation built for scalable features and persistent layouts.
      </p>

      <div className="mt-8 rounded-xl border border-border bg-surface p-6">
        <h2 className="text-xl font-semibold text-foreground">Application shell ready</h2>
        <p className="mt-2 leading-7 text-muted">
          Navigate through the placeholders to verify nested routes, lazy loading, and shared
          layouts.
        </p>
      </div>
    </section>
  );
}

export default HomePage;
