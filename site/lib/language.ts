export const languagePaths = { "pt-BR": "/", "en-US": "/en" } as const;

export type Language = keyof typeof languagePaths;

export function formatText(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}
