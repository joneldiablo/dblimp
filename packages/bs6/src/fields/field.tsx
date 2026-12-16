import FieldBase, {
  FieldProps,
  FieldState,
  fieldTemplate,
} from "./field-base";

export * from "./field-base";

export default class Field<
  TProps extends FieldProps = FieldProps,
  TState extends FieldState = FieldState
> extends FieldBase<TProps, TState> {
  static jsClass = "Field";
  static template = fieldTemplate;
}
