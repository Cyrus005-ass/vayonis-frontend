// Logo horizontal VAYONIS. Nécessite les fichiers dans public/ :
// vayonis-logo-horizontal-violet.svg et vayonis-logo-horizontal-blanc.svg
type LogoProps = {
  variant?: "violet" | "blanc" | "charbon" | "auto"
  className?: string
}

export function Logo({ variant = "violet", className = "h-8" }: LogoProps) {
  if (variant === "auto") {
    return (
      <span className={`inline-flex ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/vayonis-logo-horizontal-blanc.svg"
          alt="VAYONIS"
          className="vayonis-logo-for-dark h-full w-auto"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/vayonis-logo-horizontal-violet.svg"
          alt=""
          aria-hidden="true"
          className="vayonis-logo-for-light h-full w-auto"
        />
      </span>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/vayonis-logo-horizontal-${variant}.svg`}
      alt="VAYONIS"
      className={`w-auto ${className}`}
    />
  )
}