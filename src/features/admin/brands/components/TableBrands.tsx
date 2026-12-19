import type {
  IBrandResponse
} from '@/features/admin/interfaces/brands.dto';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

import '@/features/admin/styles/components/admin-data-table.css';

interface TableBrandsProps {
  data: IBrandResponse[];
  onDelete: (brand: IBrandResponse) => void;
  // opcional si querés seleccionar la fila al hacer clic en ella
  onRowClick?: (brand: IBrandResponse) => void;
}

export const TableBrands = ({ data, onDelete, onRowClick }: TableBrandsProps) => {
  return (
    <div className="admin-table">
      <table className="admin-table__grid">
        <thead className="admin-table__header">
          <tr className="admin-table__row">
            <th className="admin-table__th">ID</th>
            <th className="admin-table__th">BRAND</th>
            <th className="admin-table__th">SLUG</th>
            <th className="admin-table__th">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {data.map((brand) => (
            <tr
              className="admin-table__row"
              key={brand.id}
              onClick={onRowClick ? () => onRowClick(brand) : undefined}
            >
              <td className="admin-table__cell">{brand.id}</td>
              <td className="admin-table__cell">{brand.name}</td>
              <td className="admin-table__cell">{brand.slug}</td>
              <td className="admin-table__cell">
                <button
                  type="button"
                  className="admin-table__action-btn"
                  aria-label={`Eliminar marca ${brand.name}`}
                  title="Eliminar"
                  onClick={(e) => {
                    e.stopPropagation(); // evita que al tocar "Eliminar" también se dispare onRowClick de la fila
                    onDelete(brand);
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