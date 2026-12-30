import type { ICache } from '../types/Cache.js';
import { Platform } from '../utils/Utils.js';
import evaluate from './jsruntime/default.js';
import sha1Hash from './polyfills/web-crypto.js';

class Cache implements ICache {
  #persistent_directory: string;
  #persistent: boolean;

  constructor(persistent = false, persistent_directory?: string) {
    this.#persistent_directory = persistent_directory || '';
    this.#persistent = persistent;
  }

  get cache_dir() {
    return this.#persistent ? this.#persistent_directory : '';
  }

  /**
   * The Workers Cache API only accepts a `Request` or a URL as the cache key,
   * so arbitrary keys like `innertube_session_data` are mapped to a synthetic URL.
   */
  #toCacheKey(key: string) {
    return `https://youtubei.js.cache/${encodeURIComponent(key)}`;
  }

  async get(key: string) {
    const cache = await caches.open('yt-api');

    const response = await cache.match(this.#toCacheKey(key));
    if (!response) return undefined;

    return response.arrayBuffer();
  }

  async set(key: string, value: ArrayBuffer) {
    const cache = await caches.open('yt-api');
    // Without an explicit TTL the response may not be stored at all.
    await cache.put(this.#toCacheKey(key), new Response(value, {
      headers: { 'Cache-Control': 'max-age=31536000' }
    }));
  }

  async remove(key: string) {
    const cache = await caches.open('yt-api');

    await cache.delete(this.#toCacheKey(key));
  }
}

Platform.load({
  runtime: 'cf-worker',
  server: true,
  Cache: Cache,
  sha1Hash,
  uuidv4() {
    return crypto.randomUUID();
  },
  eval: evaluate,
  fetch: fetch.bind(globalThis),
  Request: Request,
  Response: Response,
  Headers: Headers,
  FormData: FormData,
  File: File,
  ReadableStream: ReadableStream,
  CustomEvent: CustomEvent
});

export * from './lib.js';
import Innertube from './lib.js';
export default Innertube;
