function PageHeader({ eyebrow, title, children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs uppercase tracking-widest text-muted">
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl font-semibold">{title}</h1>
      </div>
      {children}
    </div>
  );
}

export default PageHeader;
