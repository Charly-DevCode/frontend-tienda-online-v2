import { Link } from 'react-router';

import type { 
  ICategoryResponse 
} from '@/features/admin/interfaces/categories.dto';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';

import '@/features/admin/categories/styles/components/table-categories.css';

interface TableCategoriesProps {
  data: ICategoryResponse[];
}

export const TableCategories = ({ data }: TableCategoriesProps) => {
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
            data.map( ( category ) => {
              return(
                <tr className='table-categories__row' key={ category.id }>
                  <td className='table-categories__cell'>{ category.id }</td>
                  <td className='table-categories__cell'>
                    <Link 
                      to={`/admin/categories/${ category.id }`} 
                      className='table-categories__link'
                    >
                      { category.name }
                    </Link>
                  </td>
                  <td className='table-categories__cell'>
                    <Link 
                      to={`/admin/categories/${ category.id }`} 
                      className='table-categories__link'
                    >
                      { category.slug }
                    </Link>
                  </td>
                  <td className='table-categories__cell'>
                    <Link 
                      to={`/admin/categories/${ category.id }`} 
                      className='table-categories__link'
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
