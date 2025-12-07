import { Router, Route, RootRoute, Outlet } from '@tanstack/react-router'
import { HomePage } from './routes/home'

// Route racine
const rootRoute = new RootRoute({
  component: () => (
    <div className="min-h-screen bg-background">
      <Outlet />
    </div>
  ),
})

// Route d'accueil
const indexRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

// Arbre de routes
const routeTree = rootRoute.addChildren([indexRoute])

// Créer le routeur
export const router = new Router({ routeTree })

// Type-safety pour les routes
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}