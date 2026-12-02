import { X } from "lucide-react";

type ActiveFilterPillProps = {
  label: string;
  handleClose: () => void;
};

export default function ActiveFilterPill({
  label,
  handleClose,
}: ActiveFilterPillProps) {
  return (
    <span className="inline-flex items-center w-fit gap-1 text-xs font-semibold border px-2 py-1 rounded bg-accent/10 border-text-muted/30 text-accent">
      {label}
      <button type="button" onClick={() => handleClose()}>
        <X className="size-3" />
      </button>
    </span>
  );
}
