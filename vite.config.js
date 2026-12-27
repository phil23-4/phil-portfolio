import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function inlineBuildStylesheet() {
  return {
    name: "inline-build-stylesheet",
    enforce: "post",
    apply: "build",
    generateBundle(_options, bundle) {
      const html = bundle["index.html"];
      const stylesheets = Object.values(bundle).filter(
        (asset) => asset.type === "asset" && asset.fileName.endsWith(".css")
      );

      if (!html || html.type !== "asset" || stylesheets.length !== 1) {
        throw new Error(
          `Expected index.html and one generated stylesheet; found HTML ${html?.type ?? "missing"} and CSS assets ${stylesheets.length} (${Object.keys(bundle).join(", ")})`
        );
      }

      const stylesheetLink = /<link rel="stylesheet"[^>]*href="[^"]+"[^>]*>/;
      const match = html.source.toString().match(stylesheetLink);
      if (!match) {
        throw new Error("Could not find the generated stylesheet link in index.html");
      }

      const stylesheet = stylesheets[0];
      html.source = html.source
        .toString()
        .replace(match[0], `<style>${stylesheet.source.toString()}</style>`);
      delete bundle[stylesheet.fileName];
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), inlineBuildStylesheet()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.js"],
    clearMocks: true,
    css: false,
  },
});
