import type { 
  ICategoryResponse 
} from '@/features/admin/interfaces/categories.dto';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

import '@/features/admin/categories/styles/components/table-categories.css';


interface TableCategoriesProps {
  data: ICategoryResponse[];
  onDelete: (category: ICategoryResponse) => void;
  onRowClick?: (category: ICategoryResponse) => void;
}

export const TableCategories = ({ data, onDelete, onRowClick }: TableCategoriesProps) => {
  return (
    <div className='table-categories'>
      <table className='table-categories__table'>
        <thead className='table-categories__header'>
          <tr className='table-categories__row'>
            <th className='table-categories__th'>ID</th>                  
            <th className='table-categories__th'>CATEGORY</th>
            <th className='table-categories__th'>SLUG</th>                    
            <th className='table-categories__th'>ACTIONS</th>
          </tr>
        </thead>
        <tbody className='table-categories__body'>
          {
            data.map((category) => (
              <tr 
                className='table-categories__row' 
                key={category.id}
                onClick={onRowClick ? () => onRowClick(category) : undefined}
              >
                <td className='table-categories__cell'>{category.id}</td>
                <td className='table-categories__cell'>{category.name}</td>
                <td className='table-categories__cell'>{category.slug}</td>
                <td className='table-categories__cell'>
                  <button
                    type='button'                    
                    className='table-categories__action-btn'
                    aria-label={`Eliminar categoría ${category.name}`}
                    title='Eliminar'
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(category);
                    }}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
};