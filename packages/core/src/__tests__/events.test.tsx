import React from "react";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Component from "../component";
import {
  emitComponentEvent,
  eventChannel,
  offComponentEvent,
  onComponentEvent,
} from "../events";

class Ping extends Component {
  static jsClass = "Ping";
  static events = {
    ping: { description: "Dispatched when ping is called" },
  };

  ping(detail?: any) {
    return this.emit("ping", detail);
  }

  listen(callback: (payload: any) => void) {
    return this.on("ping", callback);
  }

  stopListening() {
    this.off("ping");
  }

  protected content() {
    return <span>{this.props.name}</span>;
  }
}

describe("events contract", () => {
  it("uses event.componentName channels", () => {
    expect(eventChannel("change", "email")).toBe("change.email");
    expect(eventChannel("location")).toBe("location");
  });

  it("emits envelope { [name]: detail } via the component helper", () => {
    const received = vi.fn();
    onComponentEvent("ping", "demo", received, "test-owner");

    emitComponentEvent("ping", "demo", { value: 1 });
    expect(received).toHaveBeenCalledTimes(1);
    expect(received.mock.calls[0][0]).toEqual({ demo: { value: 1 } });

    offComponentEvent("ping", "demo", "test-owner");
    emitComponentEvent("ping", "demo", { value: 2 });
    expect(received).toHaveBeenCalledTimes(1);
  });

  it("subscribes and unsubscribes through the Component base helpers", () => {
    const ref = React.createRef<any>();
    const ownListener = vi.fn();
    const external = vi.fn();

    const { unmount } = render(<Ping name="demo" ref={ref} />);
    ref.current.listen(ownListener);
    onComponentEvent("ping", "demo", external, "external-owner");

    ref.current.ping({ ok: true });
    expect(ownListener).toHaveBeenCalledTimes(1);
    expect(external).toHaveBeenCalledTimes(1);
    expect(ownListener.mock.calls[0][0]).toEqual({
      demo: { ok: true },
    });

    unmount();
    emitComponentEvent("ping", "demo", { ok: false });
    expect(ownListener).toHaveBeenCalledTimes(1);
    expect(external).toHaveBeenCalledTimes(2);

    offComponentEvent("ping", "demo", "external-owner");
  });

  it("unsubscribes explicit listeners with off()", () => {
    const ref = React.createRef<any>();
    const listener = vi.fn();
    const { unmount } = render(<Ping name="manual" ref={ref} />);
    ref.current.listen(listener);
    ref.current.stopListening();
    ref.current.ping();
    expect(listener).not.toHaveBeenCalled();
    unmount();
  });
});
