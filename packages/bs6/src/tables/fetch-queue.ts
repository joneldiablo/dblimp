import { appCtrl } from "@dblimp/core";

export interface FetchOptions extends Record<string, any> {
  method?: string;
  body?: any;
  headers?: Record<string, string>;
}

export type Fetcher = (url: string, options?: FetchOptions) => Promise<any>;

export interface RepeatedResponse {
  success: false;
  error: true;
  reason: "repeated";
}

interface QueueEntry {
  url: string;
  options: FetchOptions;
  fetcher?: Fetcher;
  resolve: (value: any) => void;
  reject: (reason?: any) => void;
}

/**
 * Default request executor: delegates to the shared application controller so
 * base URL, headers, timeouts and fetch hooks stay centralised.
 */
const defaultFetcher: Fetcher = (url, options) =>
  appCtrl.fetch(url, options as any);

/**
 * Typed port of Kreditor's `fetch-queue`.
 *
 * Requests execute strictly one at a time. A new request for the same URL that
 * is still waiting in the queue rejects the previous pending entry with
 * `{ success: false, error: true, reason: "repeated" }` — the same contract
 * used by the original implementation.
 */
export class FetchQueue {
  private queue: QueueEntry[] = [];
  private isRunning = false;

  constructor(public fetcher: Fetcher = defaultFetcher) {}

  /** Number of requests waiting (not including the one currently running). */
  get pending(): number {
    return this.queue.length;
  }

  /** Whether the queue currently has an active request. */
  get running(): boolean {
    return this.isRunning;
  }

  /**
   * Adds a request to the queue.
   *
   * @param url Endpoint or service identifier understood by the fetcher.
   * @param options Request options forwarded to the fetcher.
   * @param fetcher Optional per-request fetcher override (used by tests/apps).
   */
  addRequest(
    url: string,
    options: FetchOptions = {},
    fetcher?: Fetcher
  ): Promise<any> {
    const index = this.queue.findIndex((entry) => entry.url === url);
    if (index !== -1) {
      const [repeated] = this.queue.splice(index, 1);
      repeated.reject({
        success: false,
        error: true,
        reason: "repeated",
      } satisfies RepeatedResponse);
    }

    return new Promise((resolve, reject) => {
      this.queue.push({ url, options, fetcher, resolve, reject });
      void this.runQueue();
    });
  }

  /** Alias kept for parity with newer `dbl-utils` callers. */
  request(
    url: string,
    options: FetchOptions = {},
    fetcher?: Fetcher
  ): Promise<any> {
    return this.addRequest(url, options, fetcher);
  }

  async runQueue(): Promise<void> {
    if (this.isRunning) return;
    this.isRunning = true;

    try {
      while (this.queue.length > 0) {
        const entry = this.queue.shift();
        if (!entry) break;
        try {
          const response = await (entry.fetcher || this.fetcher)(
            entry.url,
            entry.options
          );
          entry.resolve(response);
        } catch (error) {
          entry.reject(error);
        }
      }
    } finally {
      this.isRunning = false;
    }
  }
}

export const fetchQueue = new FetchQueue();

export default fetchQueue;
