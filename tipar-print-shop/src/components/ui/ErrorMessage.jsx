function ErrorMessage({
  title = "Не удалось загрузить данные",
  message,
  onRetry,
}) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-500/30 dark:bg-red-950/40">
      <p className="font-medium text-red-700 dark:text-red-300">{title}</p>
      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 cursor-pointer rounded-lg bg-primary px-4 py-2 text-sm text-white hover:opacity-90"
        >
          Повторить
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
