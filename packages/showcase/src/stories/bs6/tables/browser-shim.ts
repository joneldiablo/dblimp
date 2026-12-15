/**
 * Browser-only compatibility shim for the showcase preview.
 *
 * `@dblimp/bs6`'s fields barrel eagerly imports `lzma@2.3.2`, whose CommonJS
 * entry calls `require("path").join(__dirname, ...)` at module evaluation
 * time. Vite externalizes `path` in the browser, so merely importing the
 * tables (which import the fields barrel for HeaderCell defaults) throws
 * `__dirname is not defined`. FileField's LZMA path is never exercised by the
 * table stories, so this shim provides harmless browser globals before the
 * dependency is evaluated. It is scoped to the preview iframe and does not
 * modify package code.
 */
const NativeProxy = (globalThis as any).Proxy;

type AnyRecord = Record<string, any>;

const createLzmaWorkerStub = () => ({
  LZMA_WORKER: {
    compress: async () => new Uint8Array(),
    decompress: async () => new Uint8Array(),
  },
});

export function installBrowserShim(): void {
  const g = globalThis as AnyRecord;
  if (g.__dblimpShowcaseShimInstalled) return;
  g.__dblimpShowcaseShimInstalled = true;

  if (typeof g.__dirname === "undefined") g.__dirname = "/";
  if (typeof g.require === "undefined") {
    g.require = (specifier: string) => {
      if (String(specifier).includes("lzma_worker")) {
        return createLzmaWorkerStub();
      }
      return {};
    };
  }

  if (!NativeProxy || g.__dblimpProxyShim) return;
  g.__dblimpProxyShim = true;

  const PatchedProxy = function (target: any, handler?: ProxyHandler<any>) {
    if (
      handler &&
      typeof handler.get === "function" &&
      String(handler.get).includes("externalized")
    ) {
      const originalGet = handler.get;
      const patchedHandler: ProxyHandler<any> = {
        ...handler,
        get(t, prop, receiver) {
          if (prop === "join") {
            return (...parts: unknown[]) =>
              parts
                .filter((part) => part !== undefined && part !== null && part !== "")
                .map((part) => String(part))
                .join("/");
          }
          return originalGet(t, prop, receiver);
        },
      };
      return new NativeProxy(target, patchedHandler);
    }
    return new NativeProxy(target, handler);
  };
  PatchedProxy.prototype = NativeProxy.prototype;
  (PatchedProxy as any).revocable = NativeProxy.revocable;
  g.Proxy = PatchedProxy;
}

installBrowserShim();

export default installBrowserShim;
