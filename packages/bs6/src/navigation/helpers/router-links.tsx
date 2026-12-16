import React from "react";
import {
  Link as RouterLink,
  NavLink as RouterNavLink,
} from "react-router-dom";

const joinClass = (value: unknown): string => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.flat().filter(Boolean).join(" ");
  if (typeof value === "object") {
    return Object.values(value as Record<string, unknown>)
      .flat()
      .filter(Boolean)
      .join(" ");
  }
  return "";
};

const prepareProps = (raw: Record<string, any>) => {
  const {
    name: _name,
    managerName,
    label,
    placeholder,
    message,
    errorMessage,
    location,
    match,
    navigate,
    wrapper,
    wrapperClasses,
    wrapperStyle,
    active,
    component,
    tag,
    _props,
    classes,
    className,
    children,
    ...rest
  } = raw;
  const merged = { ...rest, ...(_props || {}) };
  const classNames = [joinClass(classes), joinClass(className)]
    .filter(Boolean)
    .join(" ");
  return { merged, classNames, children };
};

export interface SchemaRouterLinkProps {
  [key: string]: any;
}

/**
 * Schema-friendly router link adapter. Uses the package-level
 * `react-router-dom` peer so templates keep a single router context.
 */
export const NavigationLink = (props: SchemaRouterLinkProps) => {
  const { merged, classNames, children } = prepareProps(props);
  const { to, ...domProps } = merged;
  if (!to) {
    return (
      <span {...domProps} className={classNames || domProps.className}>
        {children}
      </span>
    );
  }
  return (
    <RouterLink {...domProps} to={to} className={classNames || domProps.className}>
      {children}
    </RouterLink>
  );
};

/**
 * Schema-friendly NavLink adapter with active/pending/transitioning class
 * normalization (`activeClassName`, `exact`/`strict` mapped to `end`).
 */
export const NavigationNavLink = (props: SchemaRouterLinkProps) => {
  const { merged, classNames, children } = prepareProps(props);
  const {
    to,
    end,
    exact,
    strict,
    activeClassName = "active",
    pendingClasses = "pending",
    transitioningClasses = "transitioning",
    ...domProps
  } = merged;
  if (!to) {
    return (
      <span {...domProps} className={classNames || domProps.className}>
        {children}
      </span>
    );
  }
  return (
    <RouterNavLink
      {...domProps}
      to={to}
      end={end ?? exact ?? strict}
      className={({ isActive, isPending, isTransitioning }) =>
        [
          classNames,
          domProps.className,
          isActive && activeClassName,
          isPending && pendingClasses,
          isTransitioning && transitioningClasses,
        ]
          .filter(Boolean)
          .join(" ")
      }
    >
      {children}
    </RouterNavLink>
  );
};

export default NavigationNavLink;
