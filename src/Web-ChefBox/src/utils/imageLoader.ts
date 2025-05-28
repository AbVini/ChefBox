export function getImagePath(path: string): string {
  try {
    return new URL(`../assets/${path}`, import.meta.url).href;
  } catch (error) {
    console.error(`Failed to load image: ${path}`, error);
    return "";
  }
}

export function getImageUrl(path: string): string {
  if (path.startsWith("http")) {
    return path;
  }

  try {
    return new URL(`../assets/${path}`, import.meta.url).href;
  } catch (error) {
    console.error(`Failed to load image: ${path}`, error);
    return "";
  }
}

