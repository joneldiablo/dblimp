import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "design-system/bootswatch/components",
    package: "design-system",
    folder: "Bootswatch 6",
    title: "Components & Themes",
    description:
      "Bootswatch-style component gallery for Bootstrap 6 with switchable Bootswatch themes (26 themes + default) and DBLimp BS6 components: chips, avatars, OTP inputs, datepickers, comboboxes, password strength and steppers.",
    tags: [
      "design-system",
      "bootswatch",
      "themes",
      "bs6",
      "components",
      "gallery",
      "chips",
      "avatars",
      "otp",
      "datepicker",
      "stepper",
    ],
    load: () => import("./stories/bootswatch-components.story"),
  },
] satisfies StoryDescriptor[];
