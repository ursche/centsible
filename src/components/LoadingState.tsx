export default function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center">
      <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-emerald-600" />
      <p className="mt-3 text-sm text-slate-500">{label}</p>
    </div>
  )
}
