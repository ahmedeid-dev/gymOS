import { useState, type ReactNode } from 'react';
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Menu as MenuIcon,
} from '@mui/icons-material';
import {
  Alert,
  AppBar,
  Box,
  Button,
  CircularProgress,
  Container,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { signOut } from 'firebase/auth';
import { useTranslation } from 'react-i18next';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { auth, db, requireAuth } from '../lib/firebase';
import { StaffAuthContext, useStaffAuthProvider } from '../lib/useStaffAuth';
import { PATH } from '../utils/path';
import Footer from './Footer';
import LanguageToggle from './LanguageToggle';
import Navbar from './Navbar';
import ThemeModeToggle from './ThemeModeToggle';

const DRAWER_WIDTH = 240;
const MINI_DRAWER_WIDTH = 68;

export default function MainLayout({ children }: { children?: ReactNode }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(!isMobile);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const staff = useStaffAuthProvider();

  const handleToggleDrawer = () => {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
    } else {
      setOpen((prev) => !prev);
    }
  };

  const logout = async () => {
    try {
      await signOut(requireAuth());
      navigate('/admin/login', { replace: true });
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  if (!auth || !db) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
        <Container maxWidth="sm" sx={{ py: 8, flex: 1 }}>
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <LanguageToggle />
            <ThemeModeToggle />
          </Stack>
          <Alert severity="warning">{t('admin.firebaseMissing')}</Alert>
        </Container>
        <Footer />
      </Box>
    );
  }

  if (staff.loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', bgcolor: 'background.default' }}>
        <Stack spacing={2} sx={{ alignItems: 'center' }}>
          <CircularProgress />
          <Typography color="text.secondary">{t('admin.checkingRole')}</Typography>
        </Stack>
      </Box>
    );
  }

  if (!staff.user) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
        <Container maxWidth="sm" sx={{ py: 8, flex: 1 }}>
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <LanguageToggle />
            <ThemeModeToggle />
          </Stack>
          <Alert
            severity="info"
            action={
              <Button component={Link} to="/admin/login" color="inherit">
                {t('admin.loginButton')}
              </Button>
            }
          >
            {t('admin.loginPrompt')}
          </Alert>
        </Container>
        <Footer />
      </Box>
    );
  }

  if (!staff.role) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
        <Container maxWidth="sm" sx={{ py: 8, flex: 1 }}>
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <LanguageToggle />
            <ThemeModeToggle />
          </Stack>
          <Alert
            severity="error"
            action={
              <Button onClick={logout} color="inherit">
                {t('common.logout')}
              </Button>
            }
          >
            {staff.error ? t(staff.error) : t('admin.noPermission')}
          </Alert>
        </Container>
        <Footer />
      </Box>
    );
  }

  const drawerContent = (expanded: boolean) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Toolbar
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: expanded ? 'flex-end' : 'center',
          px: 1,
        }}
      >
        {!isMobile && (
          <IconButton onClick={() => setOpen((prev) => !prev)}>
            {expanded
              ? theme.direction === 'rtl'
                ? <ChevronRightIcon />
                : <ChevronLeftIcon />
              : theme.direction === 'rtl'
                ? <ChevronLeftIcon />
                : <ChevronRightIcon />}
          </IconButton>
        )}
      </Toolbar>
      <Divider />
      <List sx={{ px: 1, py: 1.5, flex: 1 }}>
        {PATH.map(({ labelKey, path, Icon, exact }, index) => {
          const isActive = exact
            ? pathname === path
            : pathname === path || pathname.startsWith(`${path}/`);
          const label = t(labelKey);

          const button = (
            <ListItemButton
              selected={isActive}
              onClick={() => {
                navigate(path);
                if (isMobile) setMobileOpen(false);
              }}
              sx={{
                minHeight: 46,
                borderRadius: 2,
                justifyContent: expanded ? 'initial' : 'center',
                px: expanded ? 2 : 1.5,
                mb: 0.5,
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  '& .MuiListItemIcon-root': {
                    color: 'primary.contrastText',
                  },
                  '&:hover': {
                    bgcolor: 'primary.dark',
                  },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: expanded ? 2 : 0,
                  justifyContent: 'center',
                  color: isActive ? 'inherit' : 'text.secondary',
                }}
              >
                <Icon />
              </ListItemIcon>
              {expanded && (
                <ListItemText
                  primary={label}
                  slotProps={{
                    primary: {
                      sx: { fontWeight: isActive ? 700 : 500, fontSize: 14 },
                    },
                  }}
                />
              )}
            </ListItemButton>
          );

          return (
            <Box key={path}>
              <ListItem disablePadding sx={{ display: 'block' }}>
                {expanded ? (
                  button
                ) : (
                  <Tooltip title={label} placement={theme.direction === 'rtl' ? 'left' : 'right'}>
                    {button}
                  </Tooltip>
                )}
              </ListItem>
              {index === 0 && <Divider sx={{ my: 1 }} />}
            </Box>
          );
        })}
      </List>
    </Box>
  );

  const currentDrawerWidth = isMobile ? 0 : open ? DRAWER_WIDTH : MINI_DRAWER_WIDTH;

  return (
    <StaffAuthContext.Provider value={staff}>
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        <CssBaseline />
        <AppBar
          position="fixed"
          elevation={1}
          sx={{
            zIndex: theme.zIndex.drawer + 1,
          }}
        >
          <Toolbar sx={{ gap: 1 }}>
            <IconButton
              color="inherit"
              aria-label="toggle drawer"
              onClick={handleToggleDrawer}
              edge="start"
            >
              <MenuIcon />
            </IconButton>
            <Navbar />
          </Toolbar>
        </AppBar>

        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{
              '& .MuiDrawer-paper': {
                width: DRAWER_WIDTH,
                boxSizing: 'border-box',
              },
            }}
          >
            {drawerContent(true)}
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            sx={{
              width: currentDrawerWidth,
              flexShrink: 0,
              whiteSpace: 'nowrap',
              transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
              '& .MuiDrawer-paper': {
                width: currentDrawerWidth,
                overflowX: 'hidden',
                boxSizing: 'border-box',
                transition: theme.transitions.create('width', {
                  easing: theme.transitions.easing.sharp,
                  duration: theme.transitions.duration.enteringScreen,
                }),
              },
            }}
          >
            {drawerContent(open)}
          </Drawer>
        )}

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            minWidth: 0,
            pt: 8,
          }}
        >
          <Box sx={{ flex: 1, p: { xs: 2, md: 3 } }}>
            {children ?? <Outlet />}
          </Box>
          <Footer />
        </Box>
      </Box>
    </StaffAuthContext.Provider>
  );
}
