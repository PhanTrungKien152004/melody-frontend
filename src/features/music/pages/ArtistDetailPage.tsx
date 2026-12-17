import { useParams } from 'react-router';

function ArtistDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <section className="mx-auto max-w-5xl" aria-labelledby="artist-heading">
      <h1 id="artist-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
        Artist detail
      </h1>
      <p className="mt-4 leading-7 text-muted">
        Unverified route parameter:{' '}
        <code className="rounded-sm bg-surface-elevated px-2 py-1 text-primary-light">
          {id ?? 'unavailable'}
        </code>
      </p>
    </section>
  );
}

export default ArtistDetailPage;
