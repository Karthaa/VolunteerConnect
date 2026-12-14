import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Public marketing pages are prerendered at build time and served from
// Workers static assets. Data pages render on demand. No KV, R2 or D1 is
// needed, so the project fits the Workers free plan.
export default defineCloudflareConfig({});
