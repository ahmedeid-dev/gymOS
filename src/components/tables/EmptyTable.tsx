import { Box, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import emptyImg from '../../assets/empty.webp';

export default function EmptyTable({
  message,
  action,
}: {
  message?: string;
  action?: ReactNode;
}) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        py: 6,
        px: 2,
        width: '100%',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Box
        component="img"
        src={emptyImg}
        alt="empty"
        sx={{
          width: '100%',
          maxWidth: 260,
          height: 'auto',
          borderRadius: 2,
          opacity: 0.9,
        }}
      />
      <Typography variant="h6" sx={{ fontWeight: 700 }} color="text.secondary">
        {message ?? t('common.noData')}
      </Typography>
      {action}
    </Box>
  );
}
