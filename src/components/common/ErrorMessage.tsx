type ErrorMessageProps = { message: string; onRetry: () => void };

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-10">
      <p className="text-red-400">{message}</p>

      <button
        onClick={onRetry}
        className="bg-amber-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-amber-300 transition"
      >
        Try Again
      </button>
    </div>
  );
}

export default ErrorMessage;
