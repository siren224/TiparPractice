function Card({ title, className = "p-5", children }) {
  return (
    <div className={`rounded-2xl border border-line bg-surface ${className}`}>
      {title && <h2 className="font-semibold">{title}</h2>}
      {children}
    </div>
  );
}

export default Card;
