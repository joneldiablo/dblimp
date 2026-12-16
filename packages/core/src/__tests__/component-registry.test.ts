import { describe, expect, it, beforeEach } from "vitest";

import Component from "../component";
import {
  addComponent,
  addComponents,
  getComponent,
  getComponents,
  resetComponents,
} from "../component-registry";

class Dep extends Component {
  static jsClass = "Dep";
}

class ParentWithDep extends Component {
  static jsClass = "ParentWithDep";
  static dependencies = { Dep };
}

class MainComponent extends ParentWithDep {
  static jsClass = "MainComponent";
  static dependencies = { Injected: Dep };
}

class ImageA extends Component {
  static jsClass = "ImageA";
}

class ImageB extends Component {
  static jsClass = "ImageB";
}

class ConsumerWithImageDep extends Component {
  static jsClass = "ConsumerWithImageDep";
  static dependencies = { Image: ImageB };
}

describe("component-registry", () => {
  beforeEach(() => {
    resetComponents();
  });

  it("keeps Component as the minimal base registration", () => {
    expect(getComponent("Component")).toBe(Component);
  });

  it("registers a component by jsClass and resolves inherited dependencies", () => {
    expect(addComponent(MainComponent as any)).toBe(true);

    const registry = getComponents();
    expect(registry.MainComponent).toBe(MainComponent);
    expect(registry.Dep).toBe(Dep);
    expect(registry.Injected).toBe(Dep);
  });

  it("registers a map and preserves explicit project overrides", () => {
    addComponents({ Image: ImageA as any });
    addComponent(ConsumerWithImageDep as any);

    const registry = getComponents();
    expect(registry.Image).toBe(ImageA);
    expect(registry.ConsumerWithImageDep).toBe(ConsumerWithImageDep);
  });

  it("supports explicit names for function components", () => {
    const FunctionComponent = (() => null) as any;
    addComponent(FunctionComponent, "CustomFunction");
    expect(getComponent("CustomFunction")).toBe(FunctionComponent);
  });

  it("is cycle-safe when components depend on each other", () => {
    class CycleA extends Component {
      static jsClass = "CycleA";
      static dependencies: Record<string, any> = {};
    }
    class CycleB extends Component {
      static jsClass = "CycleB";
      static dependencies = { CycleA };
    }
    CycleA.dependencies = { CycleB };

    expect(addComponent(CycleA as any)).toBe(true);
    const registry = getComponents();
    expect(registry.CycleA).toBe(CycleA);
    expect(registry.CycleB).toBe(CycleB);
  });
});
