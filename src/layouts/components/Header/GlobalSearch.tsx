import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Search, X } from 'lucide-react';
import { createSearchParams, useLocation, useNavigate, useSearchParams } from 'react-router';

import IconButton from '@/components/ui/IconButton';
import Input from '@/components/ui/Input';
import { routePaths } from '@/lib/routes';

function GlobalSearch() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const isSearchPage = location.pathname === routePaths.search;
  const pageQuery = searchParams.get('q') ?? '';
  const [draftQuery, setDraftQuery] = useState('');
  const query = isSearchPage ? pageQuery : draftQuery;

  function updateSearchPageQuery(value: string) {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }

    setSearchParams(nextParams, { replace: true });
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;

    if (isSearchPage) {
      updateSearchPageQuery(value);
    } else {
      setDraftQuery(value);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const keyword = query.trim();

    if (isSearchPage) {
      updateSearchPageQuery(keyword);
    } else if (keyword) {
      setDraftQuery('');
      navigate({
        pathname: routePaths.search,
        search: createSearchParams({ q: keyword }).toString(),
      });
    }
  }

  function handleClear() {
    if (isSearchPage) {
      updateSearchPageQuery('');
    } else {
      setDraftQuery('');
    }
  }

  return (
    <form className="min-w-0 flex-1" onSubmit={handleSubmit} role="search">
      <Input
        autoComplete="off"
        className="min-h-11 border-transparent bg-surface-elevated pr-11 focus:border-primary-light"
        hideLabel
        label="Global music search"
        leadingIcon={<Search className="size-4" />}
        onChange={handleChange}
        placeholder="Search for songs, artists, albums..."
        trailingElement={
          query ? (
            <IconButton
              className="size-8 bg-transparent"
              icon={<X className="size-4" />}
              label="Clear search"
              onClick={handleClear}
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
