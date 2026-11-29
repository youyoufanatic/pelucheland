/**
 * Configuration de PRODUCTION (utilisée par « ng build »).
 *
 * Le site est servi par Nginx, qui relaie « /api » vers le load balancer HAProxy,
 * puis vers app1 / app2 / app3 (backend ASP.NET) et la base MariaDB répliquée.
 * Le faux backend du navigateur est donc désactivé.
 */
export const environment = {
  apiUrl: '/api',
  useMockBackend: false,
};
