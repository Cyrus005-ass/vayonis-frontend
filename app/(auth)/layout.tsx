import { Logo } from "@/components/logo"
import { GoogleButton } from "@/components/google-button"
// Mise en page des pages d'accès : panneau violet sur ordinateur, logo en haut sur mobile.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <span aria-hidden className="absolute -top-24 -right-24 size-96 rounded-full bg-turquoise/30" />
        <span aria-hidden className="absolute -bottom-32 -left-20 size-[28rem] rounded-full bg-white/20" />
        <span aria-hidden className="absolute right-24 bottom-24 size-40 rounded-full bg-coral/30" />

        <Logo variant="blanc" className="relative z-10 h-9 self-start" />

        <div className="relative z-10 max-w-md">
          <h2 className="text-4xl leading-tight font-bold">Créez. Publiez. Rayonnez.</h2>
          <p className="mt-4 text-lg text-white/90">
            La plateforme qui crée, publie et surveille vos réseaux sociaux.
          </p>
        </div>

        <p className="relative z-10 text-sm text-white/90">© VAYONIS</p>
      </aside>

      <main className="flex flex-col items-center justify-center gap-8 px-6 py-12">
        <Logo variant="violet" className="h-8 lg:hidden" />
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}