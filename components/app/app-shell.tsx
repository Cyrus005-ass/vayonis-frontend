"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { LogOut, Plus } from "lucide-react"
import { Logo } from "@/components/logo"
import { SymbolLoader } from "@/components/symbol-loader"
import { Button, buttonVariants } from "@/components/ui/button"
import { auth, getMe, logout, type User } from "@/lib/api"
import { UserProvider } from "@/components/app/user-context"
import { CREATE_ITEM, NAV_ITEMS, type NavItem } from "@/components/app/nav-config"

function initials(user: User) {
  const base = (user.full_name || user.email).trim()
  const parts = base.split(/\s+/)
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase()
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/")
}

function SidebarLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const Icon = item.icon
  const base = "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors duration-150"
  if (!item.ready) {
    return (
      <span aria-disabled="true" title="Bientôt disponible" className={`${base} cursor-not-allowed text-muted-foreground`}>
        <Icon className="size-5" aria-hidden />
        <span className="flex-1">{item.label}</span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px]">Bientôt</span>
      </span>
    )
  }
  const active = isActive(pathname, item.href)
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`${base} ${active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent/60"}`}
    >
      <Icon className="size-5" aria-hidden />
      {item.label}
    </Link>
  )
}

function BottomLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const Icon = item.icon
  const base = "flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-medium"
  if (!item.ready) {
    return (
      <span aria-disabled="true" className={`${base} text-muted-foreground opacity-60`}>
        <Icon className="size-5" aria-hidden />
        {item.label}
      </span>
    )
  }
  const active = isActive(pathname, item.href)
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`${base} ${active ? "text-primary" : "text-foreground"}`}
    >
      <span className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150 ${active ? "bg-accent" : ""}`}>
        <Icon className="size-5" aria-hidden />
      </span>
      {item.label}
    </Link>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)

  // Protection : sans jeton valide, retour à la connexion
  useEffect(() => {
    if (!auth.getToken()) {
      router.replace("/connexion")
      return
    }
    let cancelled = false
    getMe()
      .then((u) => {
        if (!cancelled) setUser(u)
      })
      .catch(() => {
        auth.clear()
        router.replace("/connexion")
      })
    return () => {
      cancelled = true
    }
  }, [router])

  function handleLogout() {
    logout()
    router.push("/connexion")
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <SymbolLoader className="size-10 text-primary" label="Chargement" />
      </div>
    )
  }

  return (
    <UserProvider value={user}>
      {/* Menu de gauche (ordinateur) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar p-4 lg:flex">
        <Link href="/dashboard" className="px-2 pt-1">
          <Logo variant="violet" className="h-8" />
        </Link>
        <nav aria-label="Navigation principale" className="mt-8 flex flex-1 flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <SidebarLink key={item.href} item={item} pathname={pathname} />
          ))}
        </nav>
        <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-sm font-medium text-primary-foreground">
            {initials(user)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user.full_name ?? "Mon compte"}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          </div>
          <Button variant="ghost" size="icon-sm" onClick={handleLogout} aria-label="Se déconnecter" title="Se déconnecter">
            <LogOut />
          </Button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-background/90 px-4 backdrop-blur lg:justify-end lg:px-8">
          <Link href="/dashboard" className="lg:hidden">
            <Logo variant="violet" className="h-7" />
          </Link>
          <div className="flex items-center gap-2">
            {CREATE_ITEM.ready ? (
              <Link href={CREATE_ITEM.href} className={buttonVariants({ size: "default" })}>
                <Plus />
                <span className="hidden sm:inline">{CREATE_ITEM.label}</span>
              </Link>
            ) : (
              <Button disabled title="Bientôt disponible" aria-label={CREATE_ITEM.label}>
                <Plus />
                <span className="hidden sm:inline">{CREATE_ITEM.label}</span>
              </Button>
            )}
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={handleLogout} aria-label="Se déconnecter">
              <LogOut />
            </Button>
          </div>
        </header>

        <main className="px-4 py-6 pb-28 lg:px-8 lg:pb-10">{children}</main>
      </div>

      {/* Barre du bas (mobile) : 4 icônes */}
      <nav aria-label="Navigation principale" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border bg-card lg:hidden">
        {NAV_ITEMS.filter((i) => i.mobile)
          .slice(0, 4)
          .map((item) => (
            <BottomLink key={item.href} item={item} pathname={pathname} />
          ))}
      </nav>
    </UserProvider>
  )
}