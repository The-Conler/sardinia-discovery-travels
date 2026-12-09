/** Extra questions per experience id. Empty until the team configures them. */
export type ExtraField = {
  id: string;
  label: { en: string; it: string };
  options: { value: string; en: string; it: string }[];
};

export const EXTRA_FIELDS: Record<string, ExtraField[]> = {};

export function extraFieldsFor(id: string): ExtraField[] {
  return EXTRA_FIELDS[id] ?? [];
}
