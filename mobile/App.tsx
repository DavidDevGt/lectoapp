import React, { useCallback, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { SyncProvider, useSync } from './src/offline/SyncContext';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { RootNavigator } from './src/navigation/RootNavigator';
import { fonts } from './src/theme/colors';

// Mantenemos el splash visible mientras se restaura la sesión guardada, para no
// mostrar el login por un instante a alguien que ya había iniciado sesión.
void SplashScreen.preventAutoHideAsync();

// Fuentes empaquetadas con la app (SIL OFL 1.1, ver docs/brand/licencias-y-activos.md):
// funcionan sin internet. Los nombres de familia vienen de los tokens.
const FONT_FILES = {
  [fonts.text]: require('./assets/fonts/AtkinsonHyperlegible-Regular.ttf') as number,
  [fonts.textBold]: require('./assets/fonts/AtkinsonHyperlegible-Bold.ttf') as number,
  [fonts.display]: require('./assets/fonts/PatrickHand-Regular.ttf') as number,
};

function AppContent() {
  const { isBootstrapping } = useAuth();
  const { isReady } = useSync();
  const [fontsLoaded, fontError] = useFonts(FONT_FILES);
  // Si una fuente no carga, la app sigue con la del sistema: nunca bloquea al estudiante.
  const fontsSettled = fontsLoaded || fontError !== null;

  const hideSplash = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    if (!isBootstrapping && isReady && fontsSettled) void hideSplash();
  }, [isBootstrapping, isReady, fontsSettled, hideSplash]);

  // Se espera también a la base local: las pantallas leen de ella, no de la red.
  if (isBootstrapping || !isReady || !fontsSettled) return null;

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
