import { readFileSync } from 'fs';
import { resolve } from 'path';
import { colors } from '../colors';

/**
 * `app.json` es JSON estático: no puede importar los tokens. Este test es el que
 * evita que los colores del ícono adaptativo y del splash se queden con un valor
 * viejo cuando cambia la paleta.
 */

interface SplashPlugin {
  backgroundColor?: string;
}

interface AppConfig {
  expo: {
    android: { adaptiveIcon: { backgroundColor: string } };
    plugins: Array<string | [string, SplashPlugin]>;
  };
}

const config = JSON.parse(readFileSync(resolve(__dirname, '../../../app.json'), 'utf-8')) as AppConfig;

describe('app.json respeta los tokens de color', () => {
  it('el fondo del ícono adaptativo es colors.iconBackground', () => {
    expect(config.expo.android.adaptiveIcon.backgroundColor.toUpperCase()).toBe(colors.iconBackground.toUpperCase());
  });

  it('el fondo del splash es colors.bgApp', () => {
    const splash = config.expo.plugins.find(
      (plugin): plugin is [string, SplashPlugin] => Array.isArray(plugin) && plugin[0] === 'expo-splash-screen',
    );
    expect(splash?.[1].backgroundColor?.toUpperCase()).toBe(colors.bgApp.toUpperCase());
  });
});
