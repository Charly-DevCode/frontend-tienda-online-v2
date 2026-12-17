import {
  ComboSortFilterByField
} from '@/features/admin/components/ComboSortFilterByField';
import {
  ComboSortOrderBy
} from '@/features/admin/components/ComboSortOrderBy';

import '@/features/admin/styles/components/filrer-bar.css';


interface FilterBarProps {
  values: string[];
  searchValue?: string;
  sortFieldValue?: string;
  sortOrderValue?: string;
  onSearchChange: (value: string) => void;
  onSortFieldChange: (value: string) => void;
  onSortOrderChange: (value: string) => void;
}

export const FilterBar = ({
  values,
  searchValue = '',
  sortFieldValue,
  sortOrderValue,
  onSearchChange,
  onSortFieldChange,
  onSortOrderChange,
}: FilterBarProps) => {
  return (
    <div className='sort-filter-bar'>
      <div className='sort-filter-bar__search'>
        <input
          type='search'
          className='sort-filter-bar__search-input'
          placeholder='Buscar...'
          aria-label='Buscar'
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className='sort-filter-bar__field'>
        <ComboSortFilterByField
          values={values}
          value={sortFieldValue}
          onChange={onSortFieldChange}
        />
      </div>

      <div className='sort-filter-bar__order-by'>
        <ComboSortOrderBy
          value={sortOrderValue}
          onChange={onSortOrderChange}
        />
      </div>
    </div>
  );
};
