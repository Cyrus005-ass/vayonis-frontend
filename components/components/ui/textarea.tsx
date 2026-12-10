import * as React from "react"
import { cn } from "cn"

// Zone de texte VAYONIS : mêmes règles que le champ (coins de 12 px, halo violet au focus).
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-32 w-full rounded-lg border border-input bg-card px-4 py-3 text-base text-foreground outline-none",
        "transition-[border-color,box-shadow] duration-150 ease-brand",
        "placeholder:text-muted-foreground",
        "focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/30",
        "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
        "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/30",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }