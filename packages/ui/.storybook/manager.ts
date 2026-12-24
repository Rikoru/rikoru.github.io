import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "mirela.ca · UI",
    brandUrl: "https://mirela.ca/",
    colorPrimary: "#a8385f",
    colorSecondary: "#a8385f",
  }),
});
