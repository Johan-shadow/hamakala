export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-light-surface" aria-busy="true">
      <div className="flex flex-col items-center gap-3">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-light-outline-variant border-t-honey" aria-hidden />
        <span className="font-label text-label-sm text-light-on-surface-variant">در حال بارگذاری…</span>
      </div>
    </main>
  );
}
