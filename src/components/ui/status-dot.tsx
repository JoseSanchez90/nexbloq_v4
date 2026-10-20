import { cn } from "@/lib/utils";

export function StatusDot({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-block size-1.5 shrink-0 rounded-full bg-[#9bff39] shadow-[0_0_7px_#a5fc5c]",
        className,
      )}
      aria-hidden="true"
    />
  );
}
