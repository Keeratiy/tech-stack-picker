import { Check, Clipboard, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";

interface CopyButtonProps {
  label: string;
  getText: () => string;
}

export function CopyButton({ label, getText }: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(getText());
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const Icon = { idle: Clipboard, copied: Check, failed: TriangleAlert }[status];
  const text = {
    idle: label,
    copied: "Copied",
    failed: "Allow clipboard access, then retry",
  }[status];

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="flex min-h-11 items-center gap-2 rounded-md border-[1.5px] border-ink px-4 text-sm font-semibold hover:bg-surface"
    >
      <Icon className="size-4" aria-hidden="true" />
      <span aria-live="polite">{text}</span>
    </button>
  );
}
