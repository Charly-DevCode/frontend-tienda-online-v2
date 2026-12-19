import type {
  ICategoryResponse
} from '@/features/admin/interfaces/categories.dto';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

import '@/features/admin/styles/components/admin-data-table.css';

interface TableCategoriesProps {
  data: ICategoryResponse[];
  onDelete: (category: ICategoryResponse) => void;
  onRowClick?: (category: ICategoryResponse) => void;
}

export const TableCategories = ({ data, onDelete, onRowClick }: TableCategoriesProps) => {
  return (
    <div className="admin-table">
      <table className="admin-table__grid">
        <thead className="admin-table__header">
          <tr className="admin-table__row">
            <th className="admin-table__th">ID</th>
            <th className="admin-table__th">CATEGORY</th>
            <th className="admin-table__th">SLUG</th>
            <th className="admin-table__th">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {data.map((category) => (
            <tr
              className="admin-table__row"
              key={category.id}
              onClick={onRowClick ? () => onRowClick(category) : undefined}
            >
              <td className="admin-table__cell">{category.id}</td>
              <td className="admin-table__cell">{category.name}</td>
              <td className="admin-table__cell">{category.slug}</td>
              <td className="admin-table__cell">
                <button
                  type="button"
                  className="admin-table__action-btn"
                  aria-label={`Eliminar categoría ${category.name}`}
                  title="Eliminar"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(category);
                  }}
                >
                  <FontAwesomeIcon icon={faTrash} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};