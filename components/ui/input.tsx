import * as React from "react"
import { cn } from "cn"

// Champ VAYONIS : 48 px de haut, coins de 12 px, halo violet de 3 px au focus.
// Erreur : contour et halo corail (aria-invalid). Le message d'erreur s'écrit en charbon, pas en corail (contraste).
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-lg border border-input bg-card px-4 text-base text-foreground outline-none",
        "transition-[border-color,box-shadow] duration-150 ease-brand",
        "placeholder:text-muted-foreground",
        "focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/30",
        "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
        "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/30",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Input }