import {
  Box,
  Link as MuiLink,
  Breadcrumbs as MuiBreadcrumbs,
  Typography,
} from '@mui/material';
import type { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export default function Breadcrumbs({
  items,
  actions,
}: {
  items: BreadcrumbItem[];
  actions?: ReactNode;
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
      }}
    >
      <MuiBreadcrumbs aria-label="breadcrumb">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          if (!isLast && item.to) {
            return (
              <MuiLink
                key={`${item.label}-${index}`}
                component={RouterLink}
                to={item.to}
                underline="hover"
                color="text.secondary"
                sx={{ fontSize: 14, fontWeight: 500 }}
              >
                {item.label}
              </MuiLink>
            );
          }
          return (
            <Typography
              key={`${item.label}-${index}`}
              color="text.primary"
              sx={{ fontSize: 14, fontWeight: 700 }}
            >
              {item.label}
            </Typography>
          );
        })}
      </MuiBreadcrumbs>
      {actions && <Box>{actions}</Box>}
    </Box>
  );
}
