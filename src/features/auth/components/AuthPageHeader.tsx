interface AuthPageHeaderProps {
  readonly title: string;
  readonly description: string;
}

function AuthPageHeader({ description, title }: AuthPageHeaderProps) {
  return (
    <header className="mt-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm leading-6 text-muted sm:text-base">{description}</p>
    </header>
  );
}

export default AuthPageHeader;
