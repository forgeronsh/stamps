/** "What's new" reads "whats-new". */
export const kebab = (label: string): string =>
  label
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** "local-runtime" is exported as LocalRuntimeStamp. */
export const exportName = (name: string): string => {
  const pascal = name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
  return `${/^\d/.test(pascal) ? "N" : ""}${pascal}Stamp`;
};
