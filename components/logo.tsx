// Logo horizontal VAYONIS. Nécessite les fichiers dans public/ :
// vayonis-logo-horizontal-violet.svg et vayonis-logo-horizontal-blanc.svg
type LogoProps = {
  variant?: "violet" | "blanc" | "charbon"
  className?: string
}

export function Logo({ variant = "violet", className = "h-8" }: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/vayonis-logo-horizontal-${variant}.svg`}
      alt="VAYONIS"
      className={`w-auto ${className}`}
    />
  )
}