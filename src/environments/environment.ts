/**
 * Configuration de DÉVELOPPEMENT (utilisée par « ng serve » / npm start).
 *
 * - apiUrl : préfixe des appels vers le tier 2 (serveurs d'application).
 * - useMockBackend : true = un faux backend tourne dans le navigateur. Il imite exactement
 *   l'API du vrai backend (mêmes routes, mêmes JSON, mêmes codes HTTP).
 *
 * La version de production (« ng build ») utilise environment.prod.ts : vrai backend.
 */
export const environment = {
  apiUrl: '/api',
  useMockBackend: true,
};
