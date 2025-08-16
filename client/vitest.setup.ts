if (!globalThis.fetch) {
  import("https://esm.sh/undici").then((module) => {
    globalThis.fetch = module.fetch as unknown as typeof fetch;
  });
}
