import { AppShell } from "@/components/app/app-shell"

// Toutes les pages du dossier (app) sont protégées et ont le menu + l'en-tête.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>
}