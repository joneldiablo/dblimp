import eventHandler from "dbl-utils/event-handler";

/**
 * Metadata describing an event emitted by a component.
 * Components may expose `static events = { change: { description, payload } }`
 * so tools and agents can discover their public event surface.
 */
export interface ComponentEventDescriptor {
  description?: string;
  payload?: Record<string, string>;
}

export type ComponentEventsContract = Record<
  string,
  ComponentEventDescriptor | string
>;

export type EventCallback<T = any> = (payload: T, eventName?: string) => void;

export interface EventEnvelope<T = unknown> {
  [componentName: string]: T;
}

const DEFAULT_EVENT_OWNER = "dblimp";

/** Builds the canonical channel name: `<event>.<componentName>`. */
export const eventChannel = (event: string, componentName?: string): string =>
  componentName ? `${event}.${componentName}` : event;

/** Dispatches a raw event through the shared `dbl-utils` event handler. */
export const emitEvent = (eventName: string, payload?: any): boolean => {
  eventHandler.dispatch(eventName, payload);
  return true;
};

/** Subscribes to a raw event channel. */
export const onEvent = <T = any>(
  eventName: string,
  callback: EventCallback<T>,
  owner: string = DEFAULT_EVENT_OWNER
): void => {
  eventHandler.subscribe(eventName, callback, owner);
};

/** Unsubscribes a raw event channel for the given owner (default `"dblimp"`). */
export const offEvent = (
  eventName: string,
  owner: string = DEFAULT_EVENT_OWNER
): void => {
  eventHandler.unsubscribe(eventName, owner);
};

/**
 * Emits a component event using the canonical envelope `{ [name]: detail }`.
 *
 * @example
 * emitComponentEvent("change", "myField", { value: "hello" });
 * // dispatches "change.myField" with payload { myField: { value: "hello" } }
 */
export const emitComponentEvent = <T = unknown>(
  event: string,
  componentName: string,
  detail?: T
): boolean =>
  emitEvent(eventChannel(event, componentName), {
    [componentName]: detail,
  } satisfies EventEnvelope<T | undefined>);

/** Subscribes to `event.componentName` using the shared event handler. */
export const onComponentEvent = <T = any>(
  event: string,
  componentName: string,
  callback: EventCallback<T>,
  owner?: string
): void => onEvent(eventChannel(event, componentName), callback, owner);

/** Unsubscribes from `event.componentName`. */
export const offComponentEvent = (
  event: string,
  componentName: string,
  owner?: string
): void => offEvent(eventChannel(event, componentName), owner);
