import { describe, expect, it, vi } from "vitest";

import { FetchQueue } from "../fetch-queue";

const deferred = <T,>() => {
  let resolve!: (value: T) => void;
  let reject!: (reason?: any) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

describe("FetchQueue", () => {
  it("runs requests sequentially and resolves each caller", async () => {
    const first = deferred<any>();
    const second = deferred<any>();
    const fetcher = vi
      .fn()
      .mockReturnValueOnce(first.promise)
      .mockReturnValueOnce(second.promise);
    const queue = new FetchQueue(fetcher);

    const p1 = queue.addRequest("/a", { method: "POST" });
    const p2 = queue.addRequest("/b", { method: "POST" });

    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(queue.running).toBe(true);
    expect(queue.pending).toBe(1);

    first.resolve({ data: [1] });
    await expect(p1).resolves.toEqual({ data: [1] });

    expect(fetcher).toHaveBeenCalledTimes(2);
    second.resolve({ data: [2] });
    await expect(p2).resolves.toEqual({ data: [2] });
    expect(queue.pending).toBe(0);
    expect(queue.running).toBe(false);
  });

  it("rejects queued duplicate URL with reason repeated", async () => {
    const first = deferred<any>();
    const second = deferred<any>();
    const fetcher = vi
      .fn()
      .mockReturnValueOnce(first.promise)
      .mockReturnValueOnce(second.promise);
    const queue = new FetchQueue(fetcher);

    const p1 = queue.addRequest("/same", { method: "POST" });
    const p2 = queue.addRequest("/same", { method: "POST" });
    const p3 = queue.addRequest("/same", { method: "POST" });

    // The queued duplicate (p2) is replaced by p3 and rejected as repeated.
    await expect(p2).rejects.toMatchObject({
      success: false,
      error: true,
      reason: "repeated",
    });
    expect(queue.pending).toBe(1);

    first.resolve({ ok: 1 });
    await expect(p1).resolves.toEqual({ ok: 1 });
    second.resolve({ ok: 2 });
    await expect(p3).resolves.toEqual({ ok: 2 });
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("rejects failed requests and keeps processing the queue", async () => {
    const fetcher = vi
      .fn()
      .mockRejectedValueOnce(new Error("boom"))
      .mockResolvedValueOnce({ ok: true });
    const queue = new FetchQueue(fetcher);

    const p1 = queue.addRequest("/fail");
    const p2 = queue.addRequest("/ok");

    await expect(p1).rejects.toThrow("boom");
    await expect(p2).resolves.toEqual({ ok: true });
    expect(queue.running).toBe(false);
  });

  it("supports per-request fetcher override and request alias", async () => {
    const defaultFetcher = vi.fn();
    const customFetcher = vi.fn().mockResolvedValue({ custom: true });
    const queue = new FetchQueue(defaultFetcher);

    const result = await queue.request("/custom", {}, customFetcher);
    expect(result).toEqual({ custom: true });
    expect(customFetcher).toHaveBeenCalledWith("/custom", {});
    expect(defaultFetcher).not.toHaveBeenCalled();
  });
});
