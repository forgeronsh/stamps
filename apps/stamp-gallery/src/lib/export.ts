import type { Stamp } from "@forgeron/stamps";

/** The name the package exports a Stamp under: "local-runtime" is LocalRuntimeStamp. */
export const exportName = (stamp: Pick<Stamp, "name">): string => {
  const pascal = stamp.name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
  return `${/^\d/.test(pascal) ? "N" : ""}${pascal}Stamp`;
};

export function download(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** The PNG of an SVG, at the size the SVG says. */
export function png(svg: string): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      canvas.getContext("2d")?.drawImage(image, 0, 0);
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("no PNG"))));
    };
    image.onerror = () => reject(new Error("the SVG did not load"));
    image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  });
}
