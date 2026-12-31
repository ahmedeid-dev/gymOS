import {
  Alert,
  Box,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Breadcrumbs, { type BreadcrumbItem } from '../Breadcrumbs';
import EmptyTable from '../tables/EmptyTable';

export default function ListWrapper({
  title,
  subtitle,
  breadcrumbs,
  actions,
  toolbar,
  isEmpty = false,
  emptyMessage,
  emptyAction,
  loading = false,
  error,
  children,
}: {
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  toolbar?: ReactNode;
  isEmpty?: boolean;
  emptyMessage?: string;
  emptyAction?: ReactNode;
  loading?: boolean;
  error?: string;
  children: ReactNode;
}) {
  const { t } = useTranslation();

  return (
    <Stack spacing={2.5} sx={{ width: '100%' }}>
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}

      {(title || actions) && (
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' } }}
        >
          <Box>
            {title && (
              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {actions && <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>{actions}</Stack>}
        </Stack>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {toolbar && (
        <Paper variant="outlined" sx={{ p: 2, borderRadius: 2.5 }}>
          {toolbar}
        </Paper>
      )}

      <Paper variant="outlined" sx={{ borderRadius: 2.5, overflow: 'hidden' }}>
        {loading ? (
          <Stack spacing={2} sx={{ py: 8, alignItems: 'center' }}>
            <CircularProgress />
            <Typography color="text.secondary">{t('common.loading')}</Typography>
          </Stack>
        ) : isEmpty ? (
          <EmptyTable message={emptyMessage} action={emptyAction} />
        ) : (
          children
        )}
      </Paper>
    </Stack>
  );
}
