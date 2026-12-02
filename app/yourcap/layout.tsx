import type { ReactNode } from "react"

export default function YourCapLayout({ children }: { children: ReactNode }) {
  return <main className="page">{children}</main>
}
