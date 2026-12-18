import FilterChip from '@/components/ui/FilterChip';

import { searchCategories, type SearchCategory } from '../search';

interface CategoryFiltersProps {
  readonly selected: SearchCategory;
  readonly onSelect: (category: SearchCategory) => void;
}

function CategoryFilters({ onSelect, selected }: CategoryFiltersProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Search categories">
      {searchCategories.map((category) => (
        <FilterChip
          key={category.value}
          onClick={() => onSelect(category.value)}
          selected={selected === category.value}
        >
          {category.label}
        </FilterChip>
      ))}
    </div>
  );
}

export default CategoryFilters;
