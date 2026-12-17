function LibraryPage() {
  return (
    <section className="mx-auto max-w-5xl" aria-labelledby="library-heading">
      <h1 id="library-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
        Library
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">
        Your saved music will appear here after authentication and data fetching are integrated.
      </p>
    </section>
  );
}

export default LibraryPage;
