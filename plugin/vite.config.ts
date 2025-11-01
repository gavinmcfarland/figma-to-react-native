import { readFile } from "node:fs/promises";
import path from "node:path";
import { Buffer } from "node:buffer";
import { defineConfig, type ConfigEnv, type PluginOption } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

const resolveSrc = (segment: string) => path.resolve(__dirname, "src", segment);

export default defineConfig(({ context }: ConfigEnv & { context?: string }) => {
  const plugins: PluginOption[] = [
    tplBase64Plugin(),
    tsconfigPaths() as PluginOption,
  ];
  if (context === "ui") {
    plugins.push(react() as PluginOption);
  }

  return {
    plugins,
    assetsInclude: ["**/*.tpl"],
    resolve: {
      alias: {
        backend: resolveSrc("backend"),
        common: resolveSrc("common"),
        config: resolveSrc("config"),
        interface: resolveSrc("interface"),
        types: resolveSrc("types"),
        utils: resolveSrc("utils"),
        store: resolveSrc("store.ts"),
      },
    },
  };
});

function tplBase64Plugin(): PluginOption {
  return {
    name: "tpl-base64-loader",
    enforce: "pre",
    async load(id) {
      if (id.endsWith(".tpl")) {
        const contents = await readFile(id, "utf8");
        const encoded = Buffer.from(contents, "utf8").toString("base64");
        return `export default ${JSON.stringify(encoded)};`;
      }
      return null;
    },
  };
}
