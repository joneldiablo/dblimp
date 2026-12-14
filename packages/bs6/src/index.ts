import type { ComponentType } from "react";

/**
 * @dblimp/bs6 — Bootstrap 6 alpha component package.
 *
 * Fresh Bootstrap 6 implementation copied from @dblimp/bs5, intentionally
 * independent from its predecessor. Public names mirror @dblimp/bs5 so apps can
 * swap `bs5Components` for `bs6Components` in `appCtrl.init({ components })`.
 *
 * Alpha status: Bootstrap 6 is pinned to `6.0.0-alpha.2`. Components are being
 * migrated in the BS6 workstream; this scaffold defines the package contract.
 */
export const bs6Components: Record<string, ComponentType<any>> = {};

export default bs6Components;
