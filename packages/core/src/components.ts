import Component from "./component";
import JsonRenderComponent from "./json-render-component";
import ComplexComponent from "./complex-component";
import Form from "./forms/form";
import Route from "./react-router-schema/route";
import CONTAINERS from "./containers";
import MEDIA_COMPONENTS from "./media";
import NAVIGATION_COMPONENTS from "./navigation";

/**
 * Core component map ready to spread into `appCtrl.init({ components })`.
 *
 * @example
 * ```ts
 * appCtrl.init({
 *   components: { ...coreComponents, ...projectComponents },
 * });
 * ```
 */
export const coreComponents = {
  Component,
  JsonRenderComponent,
  ComplexComponent,
  Form,
  Route,
  ...CONTAINERS,
  ...MEDIA_COMPONENTS,
  ...NAVIGATION_COMPONENTS,
};

export * from "./component";
export * from "./json-render-component";
export * from "./containers";
export * from "./fields";
export * from "./media";
export * from "./navigation";
export * from "./react-router-schema/route";
export * from "./component-registry";
