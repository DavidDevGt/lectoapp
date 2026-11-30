import React, { useCallback, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { SyncProvider, useSync } from './src/offline/SyncContext';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { RootNavigator } from './src/navigation/RootNavigator';

// Mantenemos el splash visible mientras se restaura la sesión guardada, para no
// mostrar el login por un instante a alguien que ya había iniciado sesión.
void SplashScreen.preventAutoHideAsync();

function AppContent() {
  const { isBootstrapping } = useAuth();
  const { isReady } = useSync();

  const hideSplash = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    if (!isBootstrapping && isReady) void hideSplash();
  }, [isBootstrapping, isReady, hideSplash]);

  // Se espera también a la base local: las pantallas leen de ella, no de la red.
  if (isBootstrapping || !isReady) return null;

  return <RootNavigator />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <StatusBar style="dark" />
        <AuthProvider>
          <SyncProvider>
            <AppContent />
          </SyncProvider>
        </AuthProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
