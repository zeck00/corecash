export default function DashboardLoading() {
  return (
    <div className="animate-pulse">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-9 w-9 rounded-lg bg-muted" />
        <div>
          <div className="h-4 w-32 bg-muted rounded" />
          <div className="h-3 w-20 bg-muted rounded mt-1.5" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="h-[84px] bg-muted rounded-lg" />
        <div className="h-[84px] bg-muted rounded-lg" />
      </div>

      <div className="space-y-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-[62px] bg-muted rounded-lg" />
        ))}
      </div>
    </div>
  );
}
