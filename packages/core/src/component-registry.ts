import React from "react";

import Component from "./component";

export type RegisteredComponent =
  | React.FC<any>
  | typeof React.Component<any, any>
  | typeof Component<any, any>;

/**
 * Shared component registry consumed by `JsonRender`.
 *
 * Components are registered explicitly by the application (usually through
 * `appCtrl.init({ components })`). Packages export plain component maps and
 * never register themselves as an import side effect.
 */
const COMPONENTS: Record<string, RegisteredComponent> = {
  Component,
};

const registering = new Set<string>();

const collectDependencies = (
  component: any
): Record<string, RegisteredComponent> => {
  const chain: Record<string, RegisteredComponent>[] = [];
  for (
    let current = component;
    current && current !== Function.prototype;
    current = Object.getPrototypeOf(current)
  ) {
    if (current.dependencies) chain.unshift(current.dependencies);
  }
  return Object.assign({}, ...chain);
};

const resolveComponentName = (
  component: RegisteredComponent,
  name?: string
): string | undefined => {
  if (name) return name;
  const anyComponent = component as any;
  return (
    anyComponent.jsClass ||
    anyComponent.displayName ||
    (anyComponent.name && anyComponent.name !== "Component"
      ? anyComponent.name
      : undefined)
  );
};

/**
 * Registers a single component and its declared dependencies.
 *
 * Dependencies come from the static `dependencies` property and are only
 * registered when their name is not already present, so explicit project
 * registrations always take precedence.
 *
 * @example
 * ```ts
 * addComponent(HeaderBlog);
 * ```
 */
export const addComponent = (
  component: RegisteredComponent,
  name?: string
): boolean => {
  if (!component) return false;
  const key = resolveComponentName(component, name);
  if (!key || registering.has(key)) return false;

  registering.add(key);
  try {
    const dependencies = collectDependencies(component);
    Object.entries(dependencies).forEach(([depName, dependency]) => {
      if (!COMPONENTS[depName]) addComponent(dependency, depName);
    });
    COMPONENTS[key] = component;
    return true;
  } finally {
    registering.delete(key);
  }
};

/**
 * Registers a map of components (`name -> component`).
 *
 * @example
 * ```ts
 * addComponents({ ...bs5Components, ...projectComponents });
 * ```
 */
export const addComponents = (
  components: Record<string, RegisteredComponent | {} | false>
): boolean => {
  if (!components) return false;
  Object.entries(components).forEach(([name, component]) => {
    if (component) addComponent(component as RegisteredComponent, name);
  });
  return true;
};

/**
 * Resolves a registered component by name.
 */
export const getComponent = (
  name: string
): RegisteredComponent | undefined => COMPONENTS[name];

/**
 * Returns a shallow copy of the currently registered components.
 */
export const getComponents = (): Record<string, RegisteredComponent> => ({
  ...COMPONENTS,
});

/**
 * Clears all registered components except the base `Component` fallback.
 * Intended for tests and isolated app setups.
 */
export const resetComponents = (): void => {
  Object.keys(COMPONENTS).forEach((name) => {
    if (name !== "Component") delete COMPONENTS[name];
  });
};

export default COMPONENTS;
