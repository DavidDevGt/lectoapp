import NetInfo from '@react-native-community/netinfo';

/**
 * Estado de la conexión. `isInternetReachable` puede ser null mientras NetInfo aún
 * no lo comprobó: solo un `false` explícito cuenta como sin conexión, para no bloquear
 * la sincronización por una duda. Si de verdad no hay internet, la petición falla
 * con ApiError('offline') y el intento queda para el siguiente sync.
 */

export interface NetworkStatus {
  isOnline(): Promise<boolean>;
  /** Avisa de cada cambio; devuelve la función para dejar de escuchar. */
  subscribe(listener: (online: boolean) => void): () => void;
}

function toOnline(state: { isConnected: boolean | null; isInternetReachable: boolean | null }): boolean {
  return state.isConnected !== false && state.isInternetReachable !== false;
}

export const networkStatus: NetworkStatus = {
  async isOnline(): Promise<boolean> {
    return toOnline(await NetInfo.fetch());
  },

  subscribe(listener: (online: boolean) => void): () => void {
    return NetInfo.addEventListener((state) => listener(toOnline(state)));
  },
};
