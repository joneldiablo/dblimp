import type { CSSProperties } from "react";
import {
  containerStyle,
  tokenStyle,
  type StyleContract,
} from "@dblimp/core";

/** Builds root CSS properties for a component's declared style contract. */
export const styleFromContract = (
  contract: StyleContract,
  instanceName: string
): CSSProperties => ({
  ...containerStyle(contract, instanceName),
  ...tokenStyle(contract.tokens),
});
