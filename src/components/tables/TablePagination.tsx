import { TablePagination as MuiTablePagination } from '@mui/material';
import type { ChangeEvent, MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';

export interface TablePaginationProps {
  count?: number;
  page?: number;
  rowsPerPage?: number;
  onPageChange?: (_event: MouseEvent<HTMLButtonElement> | null, _newPage: number) => void;
  onRowsPerPageChange?: (_event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function TablePagination({
  count = 0,
  page = 0,
  rowsPerPage = 10,
  onPageChange = () => undefined,
  onRowsPerPageChange,
}: TablePaginationProps) {
  const { t } = useTranslation();

  return (
    <MuiTablePagination
      sx={(theme) => ({
        backgroundColor: theme.palette.background.paper,
        borderTop: `1px solid ${theme.palette.divider}`,
      })}
      component="div"
      count={count}
      page={page}
      rowsPerPage={rowsPerPage}
      rowsPerPageOptions={[5, 10, 25, 50]}
      labelRowsPerPage={t('common.rowsPerPage')}
      onPageChange={onPageChange}
      onRowsPerPageChange={onRowsPerPageChange}
    />
  );
}
