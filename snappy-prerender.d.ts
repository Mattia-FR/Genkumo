declare module "snappy-prerender" {
  import type { Plugin } from "vite";

  export default function snappy(options?: Record<string, unknown>): Plugin;
}
