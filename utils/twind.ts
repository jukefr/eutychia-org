import { IS_BROWSER } from "$fresh/runtime.ts";
import { Configuration, setup } from "twind";
import { apply, css } from "twind/css";
import { dracula } from "@kay/dracula-tailwind-esm";

export * from "twind";
export const config: Configuration = {
  darkMode: "media",
  mode: "silent",
  theme: {
    colors: dracula,
  },
  plugins: {
    gay: css`
      background: linear-gradient(
        to right,
        #ff5555,
        #ffb86c,
        #f1fa8c,
        #50fa7b,
        #8be9fd,
        #6272a4,
        #bd93f9
      );
      color: transparent;
      background-clip: text;
      -webkit-background-clip: text;
      font-weight: bold;
    `,
    link: apply`
      underline text-blue-500 hover:text-blue-700 visited:text-purple
    `,
    note: apply`
      text-green-500 hover:text-green-700
    `,
  },
};
if (IS_BROWSER) setup(config);
