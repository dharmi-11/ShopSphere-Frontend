export function LoadingPanel({ message }: { message: string }) {
  return (
    <div className="panel flex items-center justify-center p-8 text-sm text-muted">
      {message}
    </div>
  );
}
