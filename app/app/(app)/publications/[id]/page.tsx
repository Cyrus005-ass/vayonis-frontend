import { Suspense } from "react"
import PublicationDetailClient from "./PublicationDetailClient"

export function generateStaticParams() {
  return []
}

export default function PublicationDetailPage({ params }: { params: { id: string } }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          <div className="h-4 w-32 animate-pulse rounded bg-muted" />
          <div className="h-40 animate-pulse rounded-lg bg-muted" />
        </div>
      }
    >
      <PublicationDetailClient id={params.id} />
    </Suspense>
  )
}
