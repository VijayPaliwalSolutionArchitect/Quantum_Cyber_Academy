export default function Loading() {
  return (
    <main className="qca-shell py-20" aria-live="polite" aria-busy="true">
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-40 rounded-full bg-navy-800" />
        <div className="h-12 w-3/4 max-w-xl rounded-2xl bg-navy-800" />
        <div className="grid gap-5 pt-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 rounded-2xl border border-line/60 bg-navy-850/80" />
          ))}
        </div>
      </div>
    </main>
  );
}
