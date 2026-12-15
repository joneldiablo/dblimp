import React from "react";
import IcoMoon, { IcoMoonProps, iconList } from "react-icomoon";

import { splitAndFlat } from "@dblimp/core";

import defaultIcons from "./app-icons-v1.0/selection.json";

let is = JSON.parse(JSON.stringify(defaultIcons));

export interface IconsProps {
  className?: string | string[];
  classes?: string | string[];
  height?: number | string;
  icon?: string | null;
  inline?: boolean;
  size?: number | string;
  style?: React.CSSProperties;
  title?: string;
  width?: number | string;
}

export default class Icons extends React.Component<IconsProps> {
  static jsClass = "Icons";
  static defaultProps: Partial<IconsProps> = {
    inline: true,
    className: "",
    icon: null,
    style: {}
  };

  render() {
    let { inline, icon, classes, className, style, width, height, title, size } = this.props;
    icon = searchIcon(icon) ? icon : "src-error";

    let cn: any[] = [Icons.jsClass, icon];
    if (className) cn.push(className);
    if (classes) cn.push(classes);
    if (inline) {
      cn.push("icon-inline");
    } else {
      style = { ...style, display: "block" };
    }

    const props: IcoMoonProps = {
      icon: icon!,
      iconSet: is,
      className: splitAndFlat(cn, " ").join(" "),
      style,
      width,
      height,
      title,
      size
    };

    return <IcoMoon {...props} />;
  }
}

export const setIconSet = (isIn: typeof is) => {
  is = isIn;
};

/**
 * Merges another IcoMoon selection set into the active set, skipping icons
 * whose canonical name is already registered (safe to run repeatedly).
 */
export const addIcons = (newSet: { icons: any[] }) => {
  if (!newSet?.icons?.length) return;
  const existing = new Set(
    (is.icons || [])
      .map((icon: any) => icon?.properties?.name)
      .filter(Boolean)
  );
  const incoming = newSet.icons.filter((icon: any) => {
    const name = icon?.properties?.name;
    if (!name || existing.has(name)) return false;
    existing.add(name);
    return true;
  });
  is.icons.push(...incoming);
};

/** Returns the names of all icons available in the active set. */
export const getList = (): string[] => iconList(is);

export const searchIcon = (icon?: string | null): string | undefined => {
  if (!icon) return undefined;
  let list = iconList(is);
  return list.find((iconName) =>
    iconName.split(/[, ]+/).some((i) => i === icon)
  );
};
