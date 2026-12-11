import type React from "react"

export function DocH2({
  id,
  children,
  border = false,
}: {
  id: string
  children: React.ReactNode
  border?: boolean
}) {
  return (
    <h2
      id={id}
      className={`font-display text-[1.75rem] font-semibold leading-tight text-foreground mt-14 mb-4 scroll-mt-24 ${border ? " border-b border-border pb-3 flex items-center gap-3 mb-5" : ""}`}
    >
      {children}
    </h2>
  )
}

export function DocH3({ children }: { children: React.ReactNode }) {
  return <h3 className="font-display text-xl font-semibold text-foreground mt-8 mb-3">{children}</h3>
}

export function DocCodeBlock({ children, lang = "ts" }: { children: string; lang?: string }) {
  return (
    <div className="code-panel overflow-hidden my-4">
      <div className="px-5 pt-4">
        <span className="text-sm font-medium text-muted-foreground">{lang}</span>
      </div>
      <pre className="px-5 pb-5 pt-3 text-[0.8125rem] font-mono text-foreground overflow-x-auto leading-relaxed whitespace-pre">
        {children}
      </pre>
    </div>
  )
}
