import {
  Bell,
  CalendarDays,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Plug,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react"

export type NavItem = {
  href: string
  label: string
  icon: LucideIcon
  /** false = page pas encore construite : l'entrée est grisée avec « Bientôt » */
  ready: boolean
  /** présent dans la barre du bas sur mobile (4 maximum) */
  mobile?: boolean
}

// Passe ready à true au fur et à mesure que les pages sont construites.
export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard, ready: true, mobile: true },
  { href: "/publications", label: "Publications", icon: FileText, ready: true, mobile: true },
  { href: "/calendrier", label: "Calendrier", icon: CalendarDays, ready: false, mobile: true },
  { href: "/comptes", label: "Comptes", icon: Plug, ready: true, mobile: true },
  { href: "/analyse-ia", label: "Analyse IA", icon: Sparkles, ready: false },
  { href: "/notifications", label: "Notifications", icon: Bell, ready: false },
  { href: "/avis", label: "Votre avis", icon: MessageSquare, ready: true },
  { href: "/parametres/profil", label: "Paramètres", icon: Settings, ready: false },
]

export const CREATE_ITEM = { href: "/publications/nouvelle", label: "Nouvelle publication", ready: true }