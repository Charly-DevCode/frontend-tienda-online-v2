import { Link } from 'react-router';

import type {
  IInvoiceResponse
} from '@/features/admin/interfaces/invoices.dto';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';

import { currencyFormatter } from '@/shared/utils/currency-formatter';
import { formatDateOnly } from '@/shared/utils/date-formatter';

import '@/features/admin/styles/components/admin-data-table.css';

interface TableInvoicesProps {
  data: IInvoiceResponse[];
}

export const TableInvoices = ({ data }: TableInvoicesProps) => {
  return (
    <div className="admin-table">
      <table className="admin-table__grid">
        <thead className="admin-table__header">
          <tr className="admin-table__row">
            <th className="admin-table__th">INVOICE NUMBER</th>
            <th className="admin-table__th">DATE</th>
            <th className="admin-table__th">FULLNAME</th>
            <th className="admin-table__th">TOTAL</th>
            <th className="admin-table__th">STATUS</th>
            <th className="admin-table__th">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {data.map((invoice) => (
            <tr
              className="admin-table__row"
              key={invoice.id}
            >
              <td className="admin-table__cell">
                <Link
                  to={`/admin/invoices/${invoice.id}`}
                  className="admin-table__link admin-table__link--accent"
                >
                  {invoice.invoice_number}
                </Link>
              </td>

              <td className="admin-table__cell">
                {formatDateOnly(invoice.date)}
              </td>

              <td className="admin-table__cell">
                <Link
                  to={`/admin/invoices/${invoice.id}`}
                  className="admin-table__link admin-table__link--accent"
                >
                  {invoice.fullname}
                </Link>
              </td>

              <td className="admin-table__cell">
                {currencyFormatter(invoice.total)}
              </td>

              <td className="admin-table__cell">
                {invoice.status}
              </td>

              <td className="admin-table__cell">
                <Link
                  to={`/admin/invoices/${invoice.id}`}
                  className="admin-table__action-btn admin-table__action-btn--edit"
                  aria-label={`Editar factura ${invoice.invoice_number}`}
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