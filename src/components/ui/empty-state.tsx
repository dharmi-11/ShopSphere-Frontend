import { Button } from "./button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="panel flex flex-col items-start gap-4 p-8">
      <span className="eyebrow">Nothing here yet</span>
      <h3 className="font-display text-2xl text-foreground">{title}</h3>
      <p className="muted-copy">{description}</p>
      {actionLabel && onAction ? (
        <Button onClick={onAction}>{actionLabel}</Button>
      ) : null}
    </div>
  );
}
