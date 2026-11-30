type LoadingSpinnerProps = {
  message?: string;
};
function LoadingSpinner({ message }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-10">
      <div className="w-10 h-10 border-4 border-zinc-700 border-t-amber-400 rounded-full animate-spin" />

      {message && <p className="text-zinc-400 text-sm">{message}</p>}
    </div>
  );
}

export default LoadingSpinner;
