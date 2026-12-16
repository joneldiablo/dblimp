import Avatar, { AvatarGroup } from "./avatar";
import Chip from "./chip";
import Stepper from "./stepper";

/**
 * Bootstrap 6 display component map: Avatar, AvatarGroup, Chip and Stepper.
 */
export const bs6Display = {
  Avatar,
  AvatarGroup,
  Chip,
  Stepper,
};

export { Avatar, AvatarGroup, Chip, Stepper };
export type {
  AvatarProps,
  AvatarSize,
  AvatarState,
  AvatarStatus,
  AvatarGroupProps,
} from "./avatar";
export type { ChipProps, ChipState } from "./chip";
export type { StepperProps, StepperItem } from "./stepper";

export default bs6Display;
