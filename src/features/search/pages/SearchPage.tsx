import { SearchX } from 'lucide-react';
import { useSearchParams } from 'react-router';

import EmptyState from '@/components/shared/EmptyState';
import ErrorState from '@/components/shared/ErrorState';
import MusicContentSkeleton from '@/components/shared/MusicContentSkeleton';
import Button from '@/components/ui/Button';
import { mockAlbums, mockArtists, mockSongs } from '@/features/music/data/mockMusic';
import { useMockQuery } from '@/lib/mock-query';
import { queryKeys } from '@/lib/query-keys';

import BrowseCategories, { type BrowseCategoryItem } from '../components/BrowseCategories';
import CategoryFilters from '../components/CategoryFilters';
import SearchField from '../components/SearchField';
import SearchResultsView from '../components/SearchResultsView';
import {
  cleanSearchKeyword,
  getTopSearchResult,
  getVisibleResultCount,
  normalizeSearchKeyword,
  readSearchCategory,
  searchMusic,
  type BrowseSearchCategory,
  type SearchCategory,
} from '../search';

const browseCategoryItems: readonly BrowseCategoryItem[] = [
  ...(mockSongs[0]
    ? [
        {
          description: `${mockSongs.length} tracks`,
          imageUrl: mockSongs[0].artworkUrl,
          label: 'Songs',
          value: 'songs' as const,
        },
      ]
    : []),
  ...(mockAlbums[0]
    ? [
        {
          description: `${mockAlbums.length} releases`,
          imageUrl: mockAlbums[0].artworkUrl,
          label: 'Albums',
          value: 'albums' as const,
        },
      ]
    : []),
  ...(mockArtists[0]
    ? [
        {
          description: `${mockArtists.length} artists`,
          imageUrl: mockArtists[0].imageUrl,
          label: 'Artists',
          value: 'artists' as const,
        },
      ]
    : []),
];

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('q') ?? '';
  const category = readSearchCategory(searchParams.get('type'));
  const hasKeyword = Boolean(normalizeSearchKeyword(keyword));
  const localResults = searchMusic(keyword, mockSongs, mockAlbums, mockArtists);
  const searchQuery = useMockQuery({
    data: localResults,
    emptyData: { albums: [], artists: [], songs: [] },
    enabled: hasKeyword,
    queryKey: queryKeys.search.results({ query: cleanSearchKeyword(keyword), type: category }),
  });
  const results = searchQuery.data ?? { albums: [], artists: [], songs: [] };
  const visibleResultCount = getVisibleResultCount(results, category);
  const topResult = getTopSearchResult(results, keyword);
  const visibleBrowseCategories =
    category === 'all'
      ? browseCategoryItems
      : browseCategoryItems.filter((item) => item.value === category);

  function updateKeyword(value: string, replace = true) {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }

    setSearchParams(nextParams, { replace });
  }

  function selectCategory(nextCategory: SearchCategory) {
    if (nextCategory === category) return;

    const nextParams = new URLSearchParams(searchParams);

    if (nextCategory === 'all') {
      nextParams.delete('type');
    } else {
      nextParams.set('type', nextCategory);
    }

    setSearchParams(nextParams);
  }

  function selectBrowseCategory(nextCategory: BrowseSearchCategory) {
    selectCategory(nextCategory);
    document.getElementById('search-page-input')?.focus();
  }

  function submitSearch() {
    updateKeyword(cleanSearchKeyword(keyword));
  }

  return (
    <section className="mx-auto w-full max-w-[96rem]" aria-labelledby="search-heading">
      <div className="md:hidden">
        <SearchField
          onChange={updateKeyword}
          onClear={() => updateKeyword('')}
          onSubmit={submitSearch}
          value={keyword}
        />
      </div>

      <h1
        className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:mt-0"
        id="search-heading"
      >
        Search
      </h1>
      <div className="mt-4">
        <CategoryFilters onSelect={selectCategory} selected={category} />
      </div>

      <p className="sr-only" aria-live="polite">
        {hasKeyword
          ? `${visibleResultCount} results for ${cleanSearchKeyword(keyword)}`
          : 'Browse music categories'}
      </p>

      {!hasKeyword ? (
        <BrowseCategories items={visibleBrowseCategories} onSelect={selectBrowseCategory} />
      ) : searchQuery.isPending ? (
        <MusicContentSkeleton className="mt-8" compact />
      ) : searchQuery.isError ? (
        <ErrorState
          className="mt-8 min-h-64 border border-border"
          description="Search results could not be loaded. Please try again."
          isRetrying={searchQuery.isFetching}
          onRetry={() => void searchQuery.refetch()}
          title="Search unavailable"
        />
      ) : visibleResultCount > 0 ? (
        <SearchResultsView category={category} results={results} topResult={topResult} />
      ) : (
        <EmptyState
          action={<Button onClick={() => updateKeyword('')}>Search again</Button>}
          className="mt-8 min-h-64 border border-border"
          description={`We couldn't find songs, albums, or artists matching “${cleanSearchKeyword(keyword)}”. Try another keyword or category.`}
          icon={<SearchX className="size-8" />}
          title="No results found"
        />
      )}
    </section>
  );
}

export default SearchPage;
