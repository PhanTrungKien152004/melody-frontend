function PageLoader() {
  return (
    <div className="flex min-h-64 items-center justify-center" role="status" aria-live="polite">
      <span
        className="size-8 animate-spin rounded-full border-2 border-border border-t-primary"
        aria-hidden="true"
      />
      <span className="sr-only">Loading page</span>
    </div>
  );
}

export default PageLoader;
