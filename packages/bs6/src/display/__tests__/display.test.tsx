import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  addComponents,
  collectSchemaComponents,
  offComponentEvent,
  onComponentEvent,
  resetComponents,
} from "@dblimp/core";

import { bs6Components } from "../../index";
import bs6Display, {
  Avatar,
  AvatarGroup,
  Chip,
  Stepper,
} from "../index";

const listen = (
  event: string,
  name: string,
  callback: (payload: any) => void
) => {
  const owner = `display-test-${event}-${name}-${Math.random()}`;
  onComponentEvent(event, name, (payload) => callback(payload), owner);
  return () => offComponentEvent(event, name, owner);
};

beforeEach(() => {
  resetComponents();
  addComponents(bs6Components);
});

describe("bs6 display map contract", () => {
  it("exports Avatar, AvatarGroup, Chip and Stepper in bs6Display and bs6Components", () => {
    expect(bs6Display).toEqual({
      Avatar,
      AvatarGroup,
      Chip,
      Stepper,
    });
    expect(bs6Components.Avatar).toBe(Avatar);
    expect(bs6Components.AvatarGroup).toBe(AvatarGroup);
    expect(bs6Components.Chip).toBe(Chip);
    expect(bs6Components.Stepper).toBe(Stepper);
  });

  it("declares schema metadata and template dependencies", () => {
    [Avatar, AvatarGroup, Chip, Stepper].forEach((ComponentClass: any) => {
      expect(ComponentClass.jsClass).toBeTruthy();
      expect(ComponentClass.template?.view).toBeTruthy();
      expect(ComponentClass.styleContract).toBeTruthy();
      expect(ComponentClass.styleContract.slots.length).toBeGreaterThan(0);
      const dependencyChain: Record<string, any> = {};
      for (
        let current = ComponentClass;
        current && current !== Function.prototype;
        current = Object.getPrototypeOf(current)
      ) {
        Object.assign(dependencyChain, current.dependencies || {});
      }
      collectSchemaComponents(ComponentClass.template.view).forEach((ref) => {
        expect(
          dependencyChain[ref.component],
          `${ComponentClass.jsClass} missing dependency ${ref.component}`
        ).toBeTruthy();
      });
    });
  });
});

describe("Avatar and AvatarGroup", () => {
  it("renders initials, theme color, sizes, subtle and status indicator", () => {
    const click = vi.fn();
    const off = listen("click", "avatar", click);
    const { container, unmount } = render(
      <Avatar
        name="avatar"
        label="AB"
        color="primary"
        size="lg"
        subtle
        status="online"
      />
    );
    const root = container.querySelector(".Avatar.avatar") as HTMLElement;
    expect(root).toBeTruthy();
    expect(root.className).toContain("avatar-lg");
    expect(root.className).toContain("avatar-subtle");
    expect(root.className).toContain("theme-primary");
    expect(screen.getByText("AB")).toBeTruthy();
    const status = container.querySelector(".avatar-status") as HTMLElement;
    expect(status.className).toContain("status-online");
    expect(status.getAttribute("role")).toBe("img");
    expect(status.getAttribute("aria-label")).toBe("online");
    fireEvent.click(root);
    expect(click).toHaveBeenCalled();
    unmount();
    off();
  });

  it("renders an image avatar and link avatar", () => {
    const { container, unmount } = render(
      <Avatar
        name="photo"
        src="https://example.test/me.png"
        alt="Me"
        color="success"
        href="/profile"
      />
    );
    const root = container.querySelector(".avatar") as HTMLElement;
    expect(root.tagName).toBe("A");
    expect(root.getAttribute("href")).toBe("/profile");
    const img = container.querySelector("img.avatar-img") as HTMLImageElement;
    expect(img.getAttribute("src")).toBe("https://example.test/me.png");
    expect(img.getAttribute("alt")).toBe("Me");
    expect(screen.queryByText("Me")).toBeNull();
    unmount();
  });

  it("renders AvatarGroup stack with shared size class", () => {
    const { container } = render(
      <AvatarGroup name="team" size="sm">
        <Avatar name="a1" label="AB" color="primary" />
        <Avatar name="a2" label="CD" color="danger" />
      </AvatarGroup>
    );
    const stack = container.querySelector(".avatar-stack") as HTMLElement;
    expect(stack).toBeTruthy();
    expect(stack.className).toContain("avatar-stack-sm");
    expect(stack.querySelectorAll(".avatar").length).toBe(2);
  });
});

describe("Chip", () => {
  it("renders static, active and colored chips", () => {
    const { container } = render(
      <div>
        <Chip name="basic" label="Basic chip" />
        <Chip name="activeChip" label="Selected" color="success" selected />
      </div>
    );
    const chips = container.querySelectorAll(".chip");
    expect(chips.length).toBe(2);
    expect(chips[0].textContent).toContain("Basic chip");
    expect(chips[1].className).toContain("theme-success");
    expect(chips[1].className).toContain("active");
  });

  it("renders action and link chips with proper tags", () => {
    const click = vi.fn();
    const off = listen("click", "actionChip", click);
    const { container, unmount } = render(
      <div>
        <Chip name="actionChip" label="Action chip" action color="info" />
        <Chip name="linkChip" label="Link chip" href="/chips" color="danger" />
      </div>
    );
    const action = container.querySelector(
      'button.chip[data-testid="x"]'
    ) as HTMLButtonElement | null;
    const actionRoot = container.querySelectorAll(".chip")[0] as HTMLElement;
    expect(actionRoot.tagName).toBe("BUTTON");
    expect(actionRoot.getAttribute("type")).toBe("button");
    fireEvent.click(actionRoot);
    expect(click).toHaveBeenCalledWith(
      expect.objectContaining({ actionChip: expect.objectContaining({ value: undefined }) })
    );
    const linkRoot = container.querySelectorAll(".chip")[1] as HTMLElement;
    expect(linkRoot.tagName).toBe("A");
    expect(linkRoot.getAttribute("href")).toBe("/chips");
    expect(action).toBeNull();
    unmount();
    off();
  });

  it("dismisses removable chips and emits dismiss event", async () => {
    const dismiss = vi.fn();
    const onDismiss = vi.fn();
    const off = listen("dismiss", "removable", dismiss);
    const { container, unmount } = render(
      <Chip
        name="removable"
        label="Remove me"
        color="warning"
        dismissible
        onDismiss={onDismiss}
      />
    );
    const dismissButton = container.querySelector(
      ".chip-dismiss"
    ) as HTMLButtonElement;
    expect(dismissButton).toBeTruthy();
    expect(dismissButton.getAttribute("aria-label")).toBe("Remove");
    fireEvent.click(dismissButton);
    await waitFor(() => {
      expect(dismiss).toHaveBeenCalledWith({
        removable: expect.objectContaining({ name: "removable" }),
      });
      expect(container.querySelector(".chip")).toBeNull();
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
    unmount();
    off();
  });
});

describe("Stepper", () => {
  it("renders vertical and horizontal steppers with active/color/disabled items", () => {
    const select = vi.fn();
    const off = listen("select", "steps", select);
    const { container, unmount } = render(
      <Stepper
        name="steps"
        horizontal
        items={[
          { label: "Create account", active: true },
          { label: "Confirm email", active: true, color: "success" },
          { label: "Finish", disabled: true },
          "Review",
        ]}
      />
    );
    const root = container.querySelector("ol.stepper") as HTMLElement;
    expect(root).toBeTruthy();
    expect(root.className).toContain("stepper-horizontal");
    const items = container.querySelectorAll("li.stepper-item");
    expect(items.length).toBe(4);
    expect(items[0].className).toContain("active");
    expect(items[1].className).toContain("theme-success");
    expect(items[2].className).toContain("disabled");
    fireEvent.click(items[1]);
    expect(select).toHaveBeenCalled();
    fireEvent.click(items[2]);
    expect(select).toHaveBeenCalledTimes(1);
    unmount();
    off();
  });
});
