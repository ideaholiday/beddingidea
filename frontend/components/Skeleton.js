export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded bg-gray-200 dark:bg-gray-800 ${className}`} />;
}

export function TableSkeleton({ rows = 5 }) {
  const items = Array.from({ length: rows });
  return (
    <div className="w-full border bg-white dark:bg-gray-900 dark:border-gray-800">
      {items.map((_, i) => (
        <div key={i} className="border-b last:border-0 border-gray-100 dark:border-gray-800">
          <div className="grid grid-cols-5 gap-2 p-3">
            <Skeleton className="h-4" />
            <Skeleton className="h-4" />
            <Skeleton className="h-4" />
            <Skeleton className="h-4" />
            <Skeleton className="h-4" />
          </div>
        </div>
      ))}
    </div>
  );
}


