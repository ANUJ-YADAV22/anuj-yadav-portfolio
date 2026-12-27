import api from './portfolio-api.mjs';
// Bind each file to its documented route, independent of platform rewrite behavior.
export function endpoint(path) {
  return {
    async fetch(request) {
      const canonical = new URL(path, request.url);
      return api.fetch(new Request(canonical, {method:request.method, headers:request.headers}), {}, {});
    }
  };
}
