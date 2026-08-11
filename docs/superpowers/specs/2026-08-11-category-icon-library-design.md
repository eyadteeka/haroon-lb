# Category icon library design

## Goal

Replace the six hand-drawn category SVGs in the landing page with a consistent, professional outline icon set while preserving the existing Blueprint visual identity and responsive card grid.

## Selected approach

Use `@phosphor-icons/react` with direct imports and `weight="thin"`.

The selected icons are:

- `SquaresFour` for سيراميك وبورسلان
- `Bathtub` for أحواض ومغاسل
- `Faucet` for خلاطات
- `Wrench` for إكسسوارات
- `Bricks` for مواد بناء
- `Pipe` for مستلزمات سباكة

Phosphor provides clear, matching symbols for all six categories, including the plumbing category, while direct imports preserve tree-shaking in the production bundle.

## Component and data design

- `src/data/categories.tsx` will store an icon component reference instead of handwritten SVG markup.
- `src/sections/CategoriesSection.tsx` will render that component through a small semantic icon wrapper.
- The wrapper is decorative and will be hidden from assistive technology because the visible category title supplies the meaning.

## Visual treatment

- Keep the existing two-, three-, and six-column responsive grid.
- Use the existing petrol color and a thin, uniform icon stroke.
- Add a restrained square Blueprint specimen frame around each icon: a faint grid, fine border, and small open corner marks.
- Retain the current card hover behavior, with no large animation or layout shift.
- Keep the category labels and all copy unchanged.

## Verification

- Type-check and production-build the application.
- Review desktop and mobile category cards for icon clarity, spacing, contrast, and the absence of horizontal overflow.
- Confirm the application imports only the six chosen icons.
