import { describe, expect, it } from "vitest";

import defaultIcons from "../app-icons-v1.0/selection.json";
import { addIcons, getList, searchIcon } from "../icons";

describe("@dblimp/icomoon default set", () => {
  it("exposes the full default icon catalog", () => {
    const names = getList();
    expect(names.length).toBe(defaultIcons.icons.length);
    expect(names).toEqual(
      expect.arrayContaining([
        "support",
        "src-error",
        "filter",
        "search",
        "lock",
        "unlocked",
        "gear",
        "bell",
      ])
    );
    expect(searchIcon("search")).toBe("search");
    expect(searchIcon("does-not-exist")).toBeUndefined();
  });

  it("merges icon sets without duplicating existing names", () => {
    const before = getList().length;
    addIcons({
      icons: [
        defaultIcons.icons[0],
        {
          icon: { paths: ["M0 0h10v10H0z"], attrs: [{}], tags: ["merge-test"] },
          attrs: [{}],
          properties: {
            id: 9999,
            order: 9999,
            name: "merge-test-icon",
            prevSize: 32,
            code: 59999,
          },
        },
      ],
    });
    const names = getList();
    expect(names.length).toBe(before + 1);
    expect(names.filter((name) => name === "support").length).toBe(1);
    expect(names).toContain("merge-test-icon");
  });
});
