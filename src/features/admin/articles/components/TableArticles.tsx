import { Link } from 'react-router';

import type {
  IArticleResponse
} from '@/features/admin/interfaces/articles.dto';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';

import { currencyFormatter } from '@/shared/utils/currency-formatter';

import '@/features/admin/styles/components/admin-data-table.css';

interface TableArticlesProps {
  data: IArticleResponse[];
}

export const TableArticles = ({ data }: TableArticlesProps) => {
  return (
    <div className="admin-table">
      <table className="admin-table__grid">
        <thead className="admin-table__header">
          <tr className="admin-table__row">
            <th className="admin-table__th">ID</th>
            <th className="admin-table__th">IMAGE</th>
            <th className="admin-table__th">TITLE</th>
            <th className="admin-table__th">BRAND</th>
            <th className="admin-table__th">CATEGORY</th>
            <th className="admin-table__th">PRICE</th>
            <th className="admin-table__th">STOCK</th>
            <th className="admin-table__th">STATUS</th>
            <th className="admin-table__th">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {data.map((article) => (
            <tr className="admin-table__row" key={article.id}>
              <td className="admin-table__cell">{article.id}</td>
              <td className="admin-table__cell">
                <img
                  src={article.image || undefined}
                  alt={article.title}
                  className="admin-table__img"
                />
              </td>
              <td className="admin-table__cell">
                <Link
                  to={`/admin/articles/${article.id}`}
                  className="admin-table__link"
                >
                  {article.title}
                </Link>
              </td>
              <td className="admin-table__cell">{article.brand_name}</td>
              <td className="admin-table__cell">{article.category_name}</td>
              <td className="admin-table__cell">{currencyFormatter(article.price)}</td>
              <td className="admin-table__cell">{article.stock} units</td>
              <td className="admin-table__cell">{article.status}</td>
              <td className="admin-table__cell">
                <Link
                  to={`/admin/articles/${article.id}`}
                  className="admin-table__action-btn admin-table__action-btn--edit"
                  aria-label={`Editar artículo ${article.title}`}
                >
                  <FontAwesomeIcon icon={faPenToSquare} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};