export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-16">
      <div className="w-full max-w-md">
        <h1 className="display text-center text-4xl text-ink">{title}</h1>
        <p className="mt-2 text-center text-muted">{subtitle}</p>
        <div className="card mt-8 space-y-4 p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
