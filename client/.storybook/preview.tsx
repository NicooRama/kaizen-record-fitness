import type {Preview} from "@storybook/react-vite";
import {QueryClientDecorator, RouterDecorator} from "../src/utils/storybook.utils";

// Consus v5 has no ThemeProvider: design tokens, base styles and the app's
// Tailwind layer all arrive through this one stylesheet.
import "../src/index.css";

const preview: Preview = {
  parameters: {
    actions: {argTypesRegex: "^on[A-Z].*"},
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export const decorators = [
  RouterDecorator,
  QueryClientDecorator,
]

export default preview;
