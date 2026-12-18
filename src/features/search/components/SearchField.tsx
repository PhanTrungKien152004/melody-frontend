import type { FormEvent } from 'react';
import { Search, X } from 'lucide-react';

import IconButton from '@/components/ui/IconButton';
import Input from '@/components/ui/Input';

interface SearchFieldProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onClear: () => void;
  readonly onSubmit: () => void;
}

function SearchField({ onChange, onClear, onSubmit, value }: SearchFieldProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} role="search">
      <Input
        autoComplete="off"
        className="min-h-11 border-border bg-surface-elevated pr-11 focus:border-primary-light"
        hideLabel
        id="search-page-input"
        label="Search songs, albums, and artists"
        leadingIcon={<Search className="size-4" />}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search songs, albums, artists..."
        trailingElement={
          value ? (
            <IconButton
              className="size-8 bg-transparent"
              icon={<X className="size-4" />}
              label="Clear search"
              onClick={onClear}
              size="sm"
            />
          ) : null
        }
        type="search"
        value={value}
      />
    </form>
  );
}

export default SearchField;
