import { useState, type FormEvent } from 'react';
import { Search, X } from 'lucide-react';
import { createSearchParams, useLocation, useNavigate } from 'react-router';

import IconButton from '@/components/ui/IconButton';
import Input from '@/components/ui/Input';
import { routePaths } from '@/lib/routes';

function GlobalSearch() {
  const location = useLocation();
  const navigate = useNavigate();
  const initialQuery =
    location.pathname === routePaths.search
      ? (new URLSearchParams(location.search).get('q')?.trim() ?? '')
      : '';
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const keyword = query.trim();

    if (!keyword) {
      return;
    }

    navigate({
      pathname: routePaths.search,
      search: createSearchParams({ q: keyword }).toString(),
    });
  }

  return (
    <form className="min-w-0 flex-1" onSubmit={handleSubmit} role="search">
      <Input
        autoComplete="off"
        className="min-h-11 border-transparent bg-surface-elevated pr-11 focus:border-primary-light"
        hideLabel
        label="Global music search"
        leadingIcon={<Search className="size-4" />}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search for songs, artists, albums..."
        trailingElement={
          query ? (
            <IconButton
              className="size-8 bg-transparent"
              icon={<X className="size-4" />}
              label="Clear search"
              onClick={() => setQuery('')}
              size="sm"
            />
          ) : null
        }
        type="search"
        value={query}
      />
    </form>
  );
}

export default GlobalSearch;
