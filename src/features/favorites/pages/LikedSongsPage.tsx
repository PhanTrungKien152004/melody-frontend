function LikedSongsPage() {
  return (
    <section className="mx-auto max-w-5xl" aria-labelledby="liked-heading">
      <h1 id="liked-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
        Liked songs
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">
        Liked music will be available here after authentication and backend integration.
      </p>
    </section>
  );
}

export default LikedSongsPage;
