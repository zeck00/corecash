export default function CoreDetailLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-4 w-20 bg-muted rounded mb-5" />
      <div className="h-6 w-48 bg-muted rounded mb-1" />
      <div className="h-4 w-28 bg-muted rounded mb-5" />

      <div className="rounded-lg border border-border p-4">
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
          <div>
            <div className="h-3 w-12 bg-muted rounded" />
            <div className="h-5 w-16 bg-muted rounded mt-1.5" />
          </div>
          <div>
            <div className="h-3 w-16 bg-muted rounded" />
            <div className="h-5 w-24 bg-muted rounded mt-1.5" />
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-5">
        <div className="h-11 bg-muted rounded-lg" />
        <div className="h-11 bg-muted rounded-lg" />
        <div className="flex gap-2">
          <div className="h-9 flex-1 bg-muted rounded-lg" />
          <div className="h-9 flex-1 bg-muted rounded-lg" />
        </div>
      </div>
    </div>
  );
}
