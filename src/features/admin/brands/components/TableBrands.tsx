import { Link } from 'react-router';

import type { 
  IBrandResponse 
} from '@/features/admin/interfaces/brands.dto';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';

import '@/features/admin/brands/styles/components/table-brands.css';

interface TableBrandsProps {
  data: IBrandResponse[];
}

export const Tablebrands = ({ data }: TableBrandsProps) => {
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
          {
            data.map( ( brand ) => {
              return(
                <tr className='table-brands__row' key={ brand.id }>
                  <td className='table-brands__cell'>{ brand.id }</td>
                  <td className='table-brands__cell'>
                    <Link 
                      to={`/admin/brands/${ brand.id }`} 
                      className='table-brands__link'
                    >
                      { brand.name }
                    </Link>
                  </td>
                  <td className='table-brands__cell'>
                    <Link 
                      to={`/admin/brands/${ brand.id }`} 
                      className='table-brands__link'
                    >
                      { brand.slug }
                    </Link>
                  </td>
                  <td className='table-brands__cell'>
                    <Link 
                      to={`/admin/brands/${ brand.id }`} 
                      className='table-brands__action-btn'
                    >
                      <FontAwesomeIcon icon={ faPenToSquare } />
                    </Link>
                  </td>
                </tr>
              )              
            })
          }
        </tbody>
      </table>
    </div>
  )
}