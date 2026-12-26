import plugin from "tailwindcss/plugin";

import { Z_INDEX } from "./z-layers";

/** Turns the layers into `z-<name>` utilities; loaded by `theme.css`. */
// noinspection JSUnusedGlobalSymbols
export default plugin(() => undefined, {
  theme: { extend: { zIndex: { ...Z_INDEX } } },
});
