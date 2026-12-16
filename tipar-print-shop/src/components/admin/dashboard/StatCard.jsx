function StatCard({ label, value, hint, icon: Icon, accent = false }) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        accent
          ? "border-primary bg-primary text-white"
          : "border-line bg-surface"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className={`text-sm ${accent ? "text-white/80" : "text-muted"}`}>
          {label}
        </p>
        <Icon className="h-4 w-4" />
      </div>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
      {hint && (
        <p
          className={`mt-1 text-xs ${accent ? "text-white/70" : "text-muted"}`}
        >
          {hint}
        </p>
      )}
    </div>
  );
}

export default StatCard;
