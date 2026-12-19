# @dblimp/bs6

Bootstrap 6 components for [@dblimp/core](https://www.npmjs.com/package/@dblimp/core), the schema-first React framework: describe UI in JSON schemas, render it with `JsonRender`. Built for humans and AI agents.

> **Alpha.** Pinned to `bootstrap@6.0.0-alpha.2`. This is the fresh path; `@dblimp/bs5` is legacy. Public component names mirror bs5, so apps can swap `bs5Components` → `bs6Components`.

**Live showcase:** https://dblimp.diablitodevops.com/ · **Repo:** https://github.com/joneldiablo/dblimp

## Install

```bash
npm install @dblimp/core @dblimp/bs6 bootstrap@6.0.0-alpha.2
```

## Register

Registration is explicit, with no side effects on import. Spread the component map into `appCtrl.init`:

```tsx
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";

appCtrl.init({
  components: {
    ...coreComponents,
    ...bs6Components,
  },
  // controllers, schema, routes, definitions, api, ...
});
```

## What's inside

- **Actions** and **Containers** (Grid/Card containers, Navbar, …)
- **Display**: `Avatar`, `AvatarGroup`, `Chip`, `Stepper` (`bs6Display`)
- **Forms/controls** (`bs6Fields`): Field/Select/Checkbox, plus Bootstrap 6 alpha 2 controls — `ComboboxField`, `DatepickerField`, `OTPInputField`, `PasswordStrengthField`
- **Navigation** (`bs6Navigation`)
- **Tables** (`bs6Tables`): `Table`, `AioTable`/`DataTable`

Uses Bootstrap 6 tokens/CSS variables, prefix utilities (`md:d-none`), ESM JS plugins, CSS Grid and container queries. No `@import "~bootstrap"`.

See the [showcase](https://dblimp.diablitodevops.com/) for live stories of every component, and the [monorepo README](https://github.com/joneldiablo/dblimp#readme) for the schema, registration and events contracts.

## License

MIT
