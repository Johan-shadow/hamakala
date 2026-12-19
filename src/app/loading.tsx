export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-light-surface" aria-busy="true">
      <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest px-6 py-12 shadow-sm md:my-6 md:max-w-3xl">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-honey/40 bg-light-secondary-container text-light-secondary">
          <span
            className="material-symbols-outlined animate-spin text-[24px]"
            aria-hidden="true"
          >
            progress_activity
          </span>
        </span>
        <span className="font-label text-label-lg text-light-on-surface">در حال بارگذاری…</span>
      </div>
    </main>
  );
}
