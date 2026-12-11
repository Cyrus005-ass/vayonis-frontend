import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Bouton VAYONIS : pilule (rayon 999 px), police Outfit Medium, 5 états :
// repos, survol (monte de 2 px + ombre, 150 ms), appui (échelle 0,97, 100 ms),
// désactivé, chargement (le symbole VAYONIS tourne).
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding font-heading font-medium whitespace-nowrap select-none outline-none " +
    "transition-[transform,box-shadow,background-color,color,border-color] duration-150 ease-brand " +
    "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] active:duration-100 " +
    "focus-visible:ring-3 focus-visible:ring-ring/40 " +
    "disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-50 " +
    "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/30 " +
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Action principale : violet, texte blanc (contraste 6,0:1)
        default:
          "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/25",
        // Action secondaire : contour violet
        outline:
          "border-2 border-primary bg-transparent text-primary hover:bg-accent aria-expanded:bg-accent",
        // Action douce : fond lavande
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-accent hover:shadow-md hover:shadow-primary/10",
        // Discret : pas de fond au repos
        ghost:
          "bg-transparent text-foreground hover:translate-y-0 hover:bg-accent hover:text-accent-foreground aria-expanded:bg-accent",
        // Action critique (supprimer, déconnecter) : corail, texte charbon pour rester lisible (6,0:1)
        destructive:
          "bg-destructive text-charcoal hover:shadow-lg hover:shadow-destructive/30",
        link: "text-primary underline-offset-4 hover:translate-y-0 hover:underline active:scale-100",
      },
      size: {
        default:
          "h-10 gap-2 px-5 text-sm has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        xs: "h-7 gap-1 px-3 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-4 text-sm [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 px-7 text-base has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        icon: "size-10",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// Le symbole VAYONIS sert de roue de chargement : il prend la couleur du texte du bouton.
// Nécessite le fichier public/vayonis-symbole-violet.svg
function Spinner() {
  const mask = "url(/vayonis-symbole-violet.svg)"
  return (
    <span
      aria-hidden="true"
      className="inline-block size-4 shrink-0 animate-vayonis-spin bg-current"
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  )
}

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /** Affiche le symbole qui tourne et bloque les clics */
    loading?: boolean
  }

function Button({
  className,
  variant = "default",
  size = "default",
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Spinner /> : null}
      {children}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }