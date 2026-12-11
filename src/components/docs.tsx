export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <div className="text-muted-foreground leading-relaxed space-y-3">{children}</div>
    </div>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre className="code-panel p-5 text-[0.8125rem] font-mono overflow-x-auto text-foreground leading-relaxed whitespace-pre">
      {children}
    </pre>
  );
}
