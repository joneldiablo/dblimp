import type { PackageId } from "./types";

/**
 * Loads the framework CSS required by a package's stories inside the preview
 * iframe. Each preview is isolated in its own iframe so Bootstrap 5 and
 * Bootstrap 6 styles never leak into each other.
 */
export async function loadPackageCss(packageId: PackageId): Promise<void> {
  if (packageId === "bs6" || packageId === "design-system") {
    await import("bootstrap6/css");
  } else {
    await import("bootstrap5/css");
  }
}
