import { useState, type MouseEvent } from 'react';
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import {
  Home as HomeIcon,
  Logout as LogoutIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { signOut } from 'firebase/auth';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import logoUrl from '../assets/Logo.webp';
import { requireAuth } from '../lib/firebase';
import { useStaffAuth } from '../lib/useStaffAuth';
import LanguageToggle from './LanguageToggle';
import ThemeModeToggle from './ThemeModeToggle';

export default function Navbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const staff = useStaffAuth();
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleLogout = async () => {
    handleCloseUserMenu();
    try {
      await signOut(requireAuth());
      navigate('/admin/login', { replace: true });
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  const initial = staff.user?.email?.charAt(0).toUpperCase() || 'G';

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        gap: 1,
      }}
    >
      <Stack
        component={Link}
        to="/admin"
        direction="row"
        spacing={1.25}
        sx={{
          alignItems: 'center',
          textDecoration: 'none',
          color: 'inherit',
        }}
      >
        <Box
          component="img"
          src={logoUrl}
          alt="GymOS"
          sx={{ width: 32, height: 32, borderRadius: 1.5, objectFit: 'cover' }}
        />
        <Typography
          variant="h6"
          noWrap
          sx={{ fontWeight: 800, letterSpacing: 0.5 }}
        >
          GymOS
        </Typography>
      </Stack>

      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <LanguageToggle />
        <ThemeModeToggle />
        <Tooltip title={staff.user?.email || t('nav.settings')}>
          <IconButton onClick={handleOpenUserMenu} sx={{ p: 0.25 }}>
            <Avatar
              sx={{
                width: 34,
                height: 34,
                bgcolor: 'secondary.main',
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              {initial}
            </Avatar>
          </IconButton>
        </Tooltip>
        <Menu
          sx={{ mt: '45px' }}
          anchorEl={anchorElUser}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          open={Boolean(anchorElUser)}
          onClose={handleCloseUserMenu}
        >
          {staff.user && (
            <Box sx={{ px: 2, py: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                {staff.user.email}
              </Typography>
              {staff.role && (
                <Typography variant="caption" color="text.secondary">
                  {t(`roles.${staff.role}`)}
                </Typography>
              )}
            </Box>
          )}
          <Divider />
          <MenuItem
            onClick={() => {
              handleCloseUserMenu();
              navigate('/');
            }}
          >
            <ListItemIcon>
              <HomeIcon fontSize="small" />
            </ListItemIcon>
            {t('common.backHome')}
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleCloseUserMenu();
              navigate('/admin/settings');
            }}
          >
            <ListItemIcon>
              <SettingsIcon fontSize="small" />
            </ListItemIcon>
            {t('nav.settings')}
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout}>
            <ListItemIcon>
              <LogoutIcon fontSize="small" color="error" />
            </ListItemIcon>
            <Typography color="error.main">{t('common.logout')}</Typography>
          </MenuItem>
        </Menu>
      </Stack>
    </Box>
  );
}
