import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// Ver src/lib/*/*.shim.js. Anclados a propósito: un alias de string matchea por
// prefijo y reescribiría el import interno de cada shim.
const shimAliases = [
  {
    find: /^react-paginate$/,
    replacement: fileURLToPath(new URL("../src/lib/react-paginate/react-paginate.shim.js", import.meta.url)),
  },
  {
    find: /^prismjs$/,
    replacement: fileURLToPath(new URL("../src/lib/prismjs/prismjs.shim.js", import.meta.url)),
  },
];

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: ["@storybook/addon-links", "@storybook/addon-mcp", "@storybook/addon-docs"],

  framework: {
    name: "@storybook/react-vite",
    options: {},
  },

  // Storybook does not load vite.config.ts plugins, so the Tailwind compiler has
  // to be registered here too or `src/index.css` resolves to bare imports.
  // Same story for the shim aliases that PaginationBar and the code editor depend on.
  viteFinal: async (config) => {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    const alias = config.resolve?.alias;
    config.resolve = {
      ...config.resolve,
      alias: Array.isArray(alias)
        ? [...alias, ...shimAliases]
        : [...Object.entries(alias ?? {}).map(([find, replacement]) => ({ find, replacement })), ...shimAliases],
    };
    return config;
  },
};
export default config;
