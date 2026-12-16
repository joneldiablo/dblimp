import AutocompleteField from "./autocomplete-field";
import CheckboxField from "./checkbox-field";
import ComboboxField from "./combobox-field";
import DateRangeField from "./date-range-field";
import DatepickerField from "./datepicker-field";
import DropFileField from "./drop-file-field";
import Field from "./field";
import FileButtonField from "./file-button-field";
import FileField from "./file-field";
import GroupField from "./group-field";
import HiddenField from "./hidden-field";
import JsonEditorField from "./json-editor-field";
import NewPasswordField from "./new-password-field";
import NoWrapField from "./no-wrap-field";
import OTPInputField from "./otp-input-field";
import PasswordStrengthField from "./password-strength-field";
import PaginationField from "./pagination-field";
import RadioField from "./radio-field";
import RangeField from "./range-field";
import SelectField from "./select-field";
import SwitchField from "./switch-field";
import TextareaField from "./textarea-field";

export {
  AutocompleteField,
  CheckboxField,
  ComboboxField,
  DateRangeField,
  DatepickerField,
  DropFileField,
  Field,
  FileButtonField,
  FileField,
  GroupField,
  HiddenField,
  JsonEditorField,
  NewPasswordField,
  NoWrapField,
  OTPInputField,
  PaginationField,
  PasswordStrengthField,
  RadioField,
  RangeField,
  SelectField,
  SwitchField,
  TextareaField,
};

export const checkbox = CheckboxField;
export const radio = RadioField;
export const select = SelectField;
export const hidden = HiddenField;

export * from "./autocomplete-field";
export * from "./checkbox-field";
export * from "./combobox-field";
export * from "./date-range-field";
export * from "./datepicker-field";
export * from "./drop-file-field";
export * from "./field";
export * from "./file-button-field";
export * from "./file-field";
export * from "./group-field";
export * from "./hidden-field";
export * from "./json-editor-field";
export * from "./new-password-field";
export * from "./no-wrap-field";
export * from "./otp-input-field";
export * from "./pagination-field";
export * from "./password-strength-field";
export * from "./radio-field";
export * from "./range-field";
export * from "./select-field";
export * from "./switch-field";
export * from "./textarea-field";

export const bs6Fields: Record<string, any> = {
  AutocompleteField,
  checkbox: CheckboxField,
  CheckboxField,
  ComboboxField,
  DateRangeField,
  DatepickerField,
  DropFileField,
  Field,
  FileButtonField,
  FileField,
  GroupField,
  hidden: HiddenField,
  HiddenField,
  JsonEditorField,
  NewPasswordField,
  NoWrapField,
  OTPInputField,
  PaginationField,
  PasswordStrengthField,
  radio: RadioField,
  RadioField,
  RangeField,
  select: SelectField,
  SelectField,
  SwitchField,
  TextareaField,
};

/** Compatibility helper: adds or overrides entries in the bs6Fields map. */
export const addFields = (
  components: Record<string, any>
): Record<string, any> => Object.assign(bs6Fields, components);

export default bs6Fields;
