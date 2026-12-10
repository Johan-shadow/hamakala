'use client';

import { useEffect, useRef, useState } from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { Provider } from 'react-redux';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';
import { makeStore } from '@/store';
import { fetchCart, clearCartError } from '@/store/cart-slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

const theme = createTheme({
  direction: 'rtl',
  palette: {
    mode: 'light',
    primary: { main: '#1B1613', contrastText: '#F7F3EC' },
    secondary: { main: '#C88A2E', contrastText: '#1B1613' },
    background: { default: '#F7F3EC', paper: '#FFFFFF' },
    text: { primary: '#1B1613', secondary: '#524942' },
    error: { main: '#BA1A1A' },
  },
  typography: {
    fontFamily: 'var(--font-vazirmatn), Vazirmatn, sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 28,
          border: '1px solid rgba(213, 203, 191, 0.7)',
          backgroundImage: 'none',
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: { backgroundColor: 'rgba(27, 22, 19, 0.45)', backdropFilter: 'blur(3px)' },
      },
    },
  },
});

function CartSync() {
  const dispatch = useAppDispatch();
  const fetched = useRef(false);
  useEffect(() => {
    if (fetched.current) return;
    fetched.current = true;
    void dispatch(fetchCart());
  }, [dispatch]);
  return null;
}

function CartErrorToast() {
  const dispatch = useAppDispatch();
  const error = useAppSelector((state) => state.cart.error);

  return (
    <Snackbar
      open={Boolean(error)}
      autoHideDuration={4500}
      onClose={() => dispatch(clearCartError())}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        severity="error"
        variant="filled"
        onClose={() => dispatch(clearCartError())}
        sx={{ fontFamily: 'var(--font-vazirmatn)', borderRadius: '999px' }}
      >
        {error}
      </Alert>
    </Snackbar>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [store] = useState(() => makeStore());

  return (
    <AppRouterCacheProvider
      options={{ key: 'muirtl', stylisPlugins: [prefixer, rtlPlugin] }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Provider store={store}>
          <CartSync />
          <CartErrorToast />
          {children}
        </Provider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
