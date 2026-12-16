export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6" aria-busy="true">
      <div className="h-8 w-2/3 max-w-lg rounded bg-background-100 animate-pulse" />
      <div className="h-4 w-1/2 max-w-md rounded bg-background-100 animate-pulse" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        <div className="lg:col-span-8 space-y-4">
          <div className="h-40 rounded-lg border border-background-200 bg-primary-50 animate-pulse" />
          <div className="h-40 rounded-lg border border-background-200 bg-primary-50 animate-pulse" />
        </div>
        <div className="lg:col-span-4 space-y-4">
          <div className="h-72 rounded-lg border border-background-200 bg-primary-50 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
