import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function Field({
  label,
  value,
  onChange,
  multiline,
  rows = 4,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
        {label}
      </Label>
      {multiline ? (
        <Textarea
          value={value}
          rows={rows}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <Input
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

export function StringList({
  label,
  items,
  onChange,
  multiline,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  multiline?: boolean;
}) {
  const set = (i: number, v: string) =>
    onChange(items.map((item, idx) => (idx === i ? v : item)));
  return (
    <div className="space-y-2">
      <Label className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
        {label}
      </Label>
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-2">
          {multiline ? (
            <Textarea value={item} rows={4} onChange={(e) => set(i, e.target.value)} />
          ) : (
            <Input value={item} onChange={(e) => set(i, e.target.value)} />
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Remove ${label} item ${i + 1}`}
            onClick={() => onChange(items.filter((_, idx) => idx !== i))}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => onChange([...items, ""])}>
        <Plus className="size-3.5" /> Add
      </Button>
    </div>
  );
}

export function ListEditor<T>({
  title,
  items,
  onChange,
  makeNew,
  renderItem,
  titleOf,
}: {
  title: string;
  items: T[];
  onChange: (items: T[]) => void;
  makeNew: () => T;
  renderItem: (item: T, update: (patch: Partial<T>) => void) => ReactNode;
  titleOf: (item: T, index: number) => string;
}) {
  const move = (i: number, dir: -1 | 1) => {
    const next = [...items];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    const a = next[i]!;
    next[i] = next[j]!;
    next[j] = a;
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <Button type="button" size="sm" onClick={() => onChange([...items, makeNew()])}>
          <Plus className="size-3.5" /> Add item
        </Button>
      </div>

      {items.length === 0 && (
        <p className="text-sm text-muted-foreground">No items yet.</p>
      )}

      {items.map((item, i) => (
        <div key={i} className="space-y-4 rounded-xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="truncate font-mono text-xs text-muted-foreground">
              {String(i + 1).padStart(2, "0")} — {titleOf(item, i)}
            </p>
            <div className="flex shrink-0 gap-1">
              <Button type="button" variant="ghost" size="icon" aria-label="Move up" onClick={() => move(i, -1)}>
                <ArrowUp className="size-4" />
              </Button>
              <Button type="button" variant="ghost" size="icon" aria-label="Move down" onClick={() => move(i, 1)}>
                <ArrowDown className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Delete item"
                onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
          {renderItem(item, (patch) =>
            onChange(items.map((it, idx) => (idx === i ? { ...it, ...patch } : it))),
          )}
        </div>
      ))}
    </div>
  );
}
