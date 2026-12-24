import type { Stamp } from "@forgeron/stamps";

/** Every word typed is found in the name, the label, the family or the note. */
export function search(stamps: readonly Stamp[], text: string, family: string | null): Stamp[] {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  return stamps.filter((s) => {
    if (family && s.family !== family) return false;
    const hay = `${s.name} ${s.label} ${s.family} ${s.note}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
