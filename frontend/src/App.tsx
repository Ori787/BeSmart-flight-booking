import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

// Import components
import { AppLayout } from './components/layout/AppLayout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { NotificationProvider } from './components/ui/NotificationProvider';
import { ThemeProvider as CustomThemeProvider } from './components/ui/ThemeProvider';

// Import hooks
import { useAutoLogin } from './hooks/useAutoLogin';
import { useAppTheme } from './hooks/useAppTheme';

// Import services
import { initializeServices } from './services/initializeServices';
import { analyticsService } from './services/analyticsService';

// Import types
import { LoadingState } from './types';

// Import constants
import { APP_CONFIG } from './constants/config';

// Create query client with professional configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: (failureCount, error: any) => {
        // Don't retry on 4xx errors
        if (error?.response?.status >= 400 && error?.response?.status < 500) {
          return false;
        }
        return failureCount < 3;
      },
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: false,
    },
  },
});

// Create Material-UI theme
const createAppTheme = (mode: 'light' | 'dark') => createTheme({
  palette: {
    mode,
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
      light: '#ff5983',
      dark: '#9a0036',
    },
    background: {
      default: mode === 'light' ? '#f5f5f5' : '#121212',
      paper: mode === 'light' ? '#ffffff' : '#1e1e1e',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2rem',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem',
    },
    h4: {
      fontWeight: 500,
      fontSize: '1.5rem',
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.25rem',
    },
    h6: {
      fontWeight: 500,
      fontSize: '1rem',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: mode === 'light' 
            ? '0 2px 8px rgba(0,0,0,0.1)' 
            : '0 2px 8px rgba(255,255,255,0.1)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
  },
});

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>('loading');
  const [error, setError] = useState<string | null>(null);
  const { theme } = useAppTheme();
  const autoLogin = useAutoLogin();

  // Initialize application services
  useEffect(() => {
    const initializeApp = async () => {
      try {
        setLoadingState('loading');
        
        // Initialize core services
        await initializeServices();
        
        // Initialize analytics
        if (APP_CONFIG.analytics.enabled) {
          analyticsService.initialize();
          analyticsService.trackPageView('App Initialization');
        }

        // Perform auto-login
        await autoLogin();
        
        setLoadingState('success');
      } catch (err) {
        console.error('Failed to initialize application:', err);
        setError(err instanceof Error ? err.message : 'Failed to initialize application');
        setLoadingState('error');
      }
    };

    initializeApp();
  }, [autoLogin]);

  // Handle loading states
  if (loadingState === 'loading') {
    return <LoadingScreen />;
  }

  if (loadingState === 'error') {
    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
        p={3}
      >
        <h1>Application Error</h1>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Reload Application
        </button>
      </Box>
    );
  }

  const muiTheme = createAppTheme(theme.mode);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={muiTheme}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <CssBaseline />
            <CustomThemeProvider>
              <NotificationProvider>
                <BrowserRouter>
                  <Suspense fallback={<LoadingScreen />}>
                    <AppLayout>
                      <AppRoutes />
                    </AppLayout>
                  </Suspense>
                </BrowserRouter>
              </NotificationProvider>
            </CustomThemeProvider>
          </LocalizationProvider>
        </ThemeProvider>
        
        {/* Development tools */}
        {/* {process.env.NODE_ENV === 'development' && (
          <ReactQueryDevtools initialIsOpen={false} />
        )} */}
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

// Lazy load routes for better performance
const AppRoutes = React.lazy(() => import('./Routes/AppRoutes').then(module => ({ default: module.AppRoutes })));

export default App; 