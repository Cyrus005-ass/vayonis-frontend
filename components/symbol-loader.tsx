// Le symbole VAYONIS qui tourne (1,2 s). Il prend la couleur du texte (bg-current).
// Nécessite public/vayonis-symbole-violet.svg
export function SymbolLoader({
  className = "size-6 text-primary",
  label,
}: {
  className?: string
  label?: string
}) {
  const mask = "url(/vayonis-symbole-violet.svg)"
  return (
    <span
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block shrink-0 animate-vayonis-spin bg-current ${className}`}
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