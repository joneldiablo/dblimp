import React, { ElementType, ReactNode, useMemo } from "react";

import resolveRefs from "dbl-utils/resolve-refs";

import JsonRender from "../json-render";
import type { ComponentProps } from "../component";

export interface JsonRenderSchema {
  view: any;
  definitions?: Record<string, any>;
  rules?: Record<string, any>;
  data?: any;
}

export interface UseJsonRenderOptions<
  TProps extends ComponentProps = ComponentProps
> {
  mutations?: (sectionName: string, section: any) => any;
  Parent?: ElementType;
  childrenIn?: string;
  definitions?: Record<string, any>;
  state?: Record<string, any>;
  data?: any;
}

/**
 * React hook wrapper around `JsonRender` for functional components.
 *
 * @example
 * function Card(props: ComponentProps & { title?: string }) {
 *   return useJsonRender(props, cardSchema, { mutations });
 * }
 */
export function useJsonRender<TProps extends ComponentProps = ComponentProps>(
  props: TProps,
  schema: JsonRenderSchema,
  options: UseJsonRenderOptions<TProps> = {}
): ReactNode {
  const { mutations, Parent, childrenIn, definitions, state, data } = options;

  const jsonRender = useMemo(() => {
    const renderer = new JsonRender(props, mutations);
    if (childrenIn) renderer.childrenIn = `${props.name}-${childrenIn}`;
    return renderer;
  }, [props, mutations, childrenIn]);

  const view = useMemo(
    () =>
      resolveRefs(
        schema.view,
        {
          props,
          definitions: {
            ...(schema.definitions ?? {}),
            ...(definitions ?? {}),
          },
          state: state ?? {},
          data: data ?? schema.data ?? {},
        },
        schema.rules
      ),
    [props, schema, definitions, state, data]
  );

  const content = jsonRender.buildContent(view);
  if (!Parent) return content;

  return React.createElement(Parent, props, content);
}

export default useJsonRender;
