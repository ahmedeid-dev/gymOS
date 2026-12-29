import { Box, Button, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <Box component="footer" sx={{ py: 3, px: 2, color: 'text.secondary' }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1}
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'center',
        }}
      >
        <Typography variant="body2">
          GymOS © {new Date().getFullYear()} — {t('common.copyright')} | {t('footer.name')}
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button
            component="a"
            href="https://wa.me/201064766798"
            target="_blank"
            rel="noreferrer"
            size="small"
          >
            {t('common.whatsapp')}
          </Button>
          <Button component="a" href="mailto:ahmedeid.dev@outlook.com" size="small">
            {t('common.emailContact')}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
