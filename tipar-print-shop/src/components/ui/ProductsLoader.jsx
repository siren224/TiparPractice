function ProductsLoader({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse overflow-hidden rounded-2xl bg-surface shadow-sm"
        >
          <div className="aspect-square bg-surface-2" />
          <div className="space-y-3 p-4">
            <div className="h-3 w-1/3 rounded bg-surface-2" />
            <div className="h-4 w-2/3 rounded bg-surface-2" />
            <div className="h-8 rounded bg-surface-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductsLoader;
