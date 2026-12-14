import { onRequestGet, onRequestPost } from "../functions/api/access.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/access" || pathname === "/api/access/") {
      if (request.method !== "POST") return onRequestGet();
      return onRequestPost({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
