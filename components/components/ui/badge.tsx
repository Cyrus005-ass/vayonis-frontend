import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { PostStatus } from "@/lib/api"

// Badges d'état de la charte : Programmé (violet), Publié (turquoise), Échec (corail).
// Le texte reste toujours en violet foncé ou en charbon, pour garder un bon contraste.
const badgeVariants = cva(
  "inline-flex h-6 shrink-0 items-center justify-center gap-1 rounded-full px-2.5 font-sub text-xs font-semibold whitespace-nowrap [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border border-border bg-transparent text-foreground",
        draft: "border border-border bg-card text-muted-foreground",
        scheduled: "bg-accent text-accent-foreground",
        processing: "bg-secondary text-secondary-foreground",
        published: "bg-turquoise/25 text-charcoal",
        warning: "bg-coral/25 text-charcoal",
        failed: "bg-coral/40 text-charcoal",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

// Correspondance entre les statuts de l'API et les badges
const POST_STATUS: Record<
  PostStatus,
  { label: string; variant: NonNullable<VariantProps<typeof badgeVariants>["variant"]> }
> = {
  draft: { label: "Brouillon", variant: "draft" },
  scheduled: { label: "Programmé", variant: "scheduled" },
  processing: { label: "En cours", variant: "processing" },
  published: { label: "Publié", variant: "published" },
  partially_failed: { label: "Partiel", variant: "warning" },
  failed: { label: "Échec", variant: "failed" },
}

function PostStatusBadge({ status, className }: { status: PostStatus; className?: string }) {
  const { label, variant } = POST_STATUS[status] ?? { label: status, variant: "outline" as const }
  return (
    <Badge variant={variant} className={className}>
      {label}
    </Badge>
  )
}

export { Badge, PostStatusBadge, badgeVariants }