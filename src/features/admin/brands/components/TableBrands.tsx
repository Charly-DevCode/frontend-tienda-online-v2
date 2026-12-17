import type { 
  IBrandResponse 
} from '@/features/admin/interfaces/brands.dto';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

import '@/features/admin/brands/styles/components/table-brands.css';

interface TableBrandsProps {
  data: IBrandResponse[];
  onDelete: (brand: IBrandResponse) => void;
  // opcional si querés seleccionar la fila al hacer clic en ella
  onRowClick?: (brand: IBrandResponse) => void; 
}

export const TableBrands = ({ data, onDelete, onRowClick }: TableBrandsProps) => {
  return (
    <div className='table-brands'>
      <table className='table-brands__table'>
        <thead className='table-brands__header'>
          <tr className='table-brands__row'>
            <th className='table-brands__th'>ID</th>
            <th className='table-brands__th'>BRAND</th>
            <th className='table-brands__th'>SLUG</th>
            <th className='table-brands__th'>ACTIONS</th>
          </tr>
        </thead>
        <tbody className='table-brands__body'>
          {data.map((brand) => (
            <tr
              className='table-brands__row'
              key={brand.id}
              onClick={onRowClick ? () => onRowClick(brand) : undefined}
            >
              <td className='table-brands__cell'>{brand.id}</td>
              <td className='table-brands__cell'>{brand.name}</td>
              <td className='table-brands__cell'>{brand.slug}</td>
              <td className='table-brands__cell'>
                <button
                  type='button'
                  className='table-brands__action-btn'
                  aria-label={`Eliminar marca ${brand.name}`}
                  title='Eliminar'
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