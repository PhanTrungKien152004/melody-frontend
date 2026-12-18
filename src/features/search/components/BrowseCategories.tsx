import MediaArtwork from '@/components/ui/MediaArtwork';
import SectionHeader from '@/components/shared/SectionHeader';

import type { BrowseSearchCategory } from '../search';

export interface BrowseCategoryItem {
  readonly value: BrowseSearchCategory;
  readonly label: string;
  readonly description: string;
  readonly imageUrl: string;
}

interface BrowseCategoriesProps {
  readonly items: readonly BrowseCategoryItem[];
  readonly onSelect: (category: BrowseSearchCategory) => void;
}

function BrowseCategories({ items, onSelect }: BrowseCategoriesProps) {
  return (
    <section className="mt-8" aria-labelledby="browse-categories-heading">
      <SectionHeader
        subtitle="Choose a category, then enter a keyword to narrow the results."
        title="Browse categories"
        titleId="browse-categories-heading"
      />
      <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:gap-4">
        {items.map((item) => (
          <button
            className="group relative min-h-32 overflow-hidden rounded-xl border border-border bg-surface text-left transition-colors hover:border-primary-light focus-visible:outline-offset-2"
            key={item.value}
            onClick={() => onSelect(item.value)}
            type="button"
          >
            <MediaArtwork
              alt=""
              className="absolute inset-y-0 right-0 w-2/5 rounded-none opacity-70 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
              imageClassName="[mask-image:linear-gradient(to_right,transparent,black_45%)]"
              src={item.imageUrl}
            />
            <span className="relative z-10 block max-w-[70%] p-5">
              <span className="block text-xl font-bold text-foreground">{item.label}</span>
              <span className="mt-2 block text-sm text-muted">{item.description}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default BrowseCategories;
