import ErrorMessage from "./ErrorMessage.jsx";

function DataState({
  loading,
  error,
  empty,
  emptyText = "Пока ничего нет",
  emptyClassName = "py-10 text-center text-muted",
  errorTitle,
  onRetry,
  loader = <p className="text-muted">Загрузка...</p>,
  children,
}) {
  if (loading) return loader;
  if (error)
    return (
      <ErrorMessage title={errorTitle} message={error} onRetry={onRetry} />
    );
  if (empty) return <p className={emptyClassName}>{emptyText}</p>;
  return children;
}

export default DataState;
