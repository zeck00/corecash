export default function SummaryLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-6 w-36 bg-muted rounded mb-4" />
      <div className="h-10 w-full bg-muted rounded-lg mb-5" />

      <div className="grid grid-cols-2 gap-3 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-[84px] bg-muted rounded-lg" />
        ))}
      </div>

      <div className="space-y-1.5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-[52px] bg-muted rounded-lg" />
        ))}
      </div>
    </div>
  );
}
