/**
 * Page d'accueil
 */

export function HomePage() {
    return (
      <div className="container mx-auto flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-blue-600 text-primary">
            Futa - Gestion numérique des salaires
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Frontend OK - Architecture prête
          </p>
          <div className="mt-8 rounded-lg border bg-card p-6 shadow-sm">
            <p className="text-sm text-card-foreground">
              ✅ React + TypeScript
            </p>
            <p className="text-sm text-card-foreground">
              ✅ TanStack Router
            </p>
            <p className="text-sm text-card-foreground">
              ✅ Tailwind CSS
            </p>
            <p className="text-sm text-card-foreground">
              ✅ shadcn/ui
            </p>
            <p className="text-sm text-card-foreground">
              ✅ Types TypeScript strictement définis
            </p>
          </div>
        </div>
      </div>
    )
  }