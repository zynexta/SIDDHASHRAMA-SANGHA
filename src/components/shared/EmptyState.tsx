import { SearchX } from "lucide-react";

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
    <div className="flex flex-col items-center justify-center border border-gold/25 bg-white/70 px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sand text-forest">
        <SearchX className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-2xl font-medium text-forest">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-charcoal/75">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 border border-forest bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-ivory transition-colors hover:bg-forest-light"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

