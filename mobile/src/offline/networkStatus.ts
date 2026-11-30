import NetInfo from '@react-native-community/netinfo';

/**
 * Estado de la conexión.
 *
 * Solo `isConnected === false` cuenta como sin conexión. A propósito NO se usa
 * `isInternetReachable`: NetInfo lo calcula con una sonda a un servidor de Google,
 * que puede fallar o tardar aunque nuestro backend esté al alcance (red escolar,
 * WiFi compartido, segundos tras reconectar). Bloquear el envío por esa sonda dejaría
 * los cuestionarios guardados sin enviarse. Si de verdad no hay internet, la petición
 * falla con ApiError('offline') y el intento queda para el siguiente sync.
 */

export interface NetworkStatus {
  isOnline(): Promise<boolean>;
  /** Avisa de cada cambio; devuelve la función para dejar de escuchar. */
  subscribe(listener: (online: boolean) => void): () => void;
}

export const networkStatus: NetworkStatus = {
  async isOnline(): Promise<boolean> {
    return (await NetInfo.fetch()).isConnected !== false;
  },

  subscribe(listener: (online: boolean) => void): () => void {
    return NetInfo.addEventListener((state) => listener(state.isConnected !== false));
  },
};
