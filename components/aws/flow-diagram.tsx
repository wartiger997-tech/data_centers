import { ArrowRight } from "lucide-react";

export function FlowDiagram({
  nodes,
  note,
}: {
  nodes: string[];
  note?: string;
}) {
  return (
    <div className="rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--sheet)] p-4 shadow-pop">
      <div className="flex flex-wrap items-center gap-2">
        {nodes.map((n, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className={
                "rounded-md border-[1.5px] border-[var(--ink)] px-2.5 py-1.5 text-xs font-bold " +
                (i === 0
                  ? "bg-[var(--green)]"
                  : i === nodes.length - 1
                  ? "bg-[var(--violet)]"
                  : "bg-[var(--card)]")
              }
            >
              {n}
            </span>
            {i < nodes.length - 1 && (
              <ArrowRight className="h-3.5 w-3.5 text-[var(--muted)]" />
            )}
          </div>
        ))}
      </div>
      {note && (
        <div className="mt-3 text-[11px] text-[var(--muted)]">▸ {note}</div>
      )}
    </div>
  );
}