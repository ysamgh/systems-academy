# Frontend Design Quality — Taste Skill 2.6

Status: design-quality integration and review brief. This is not a claim that the site has already been visually redesigned or browser-tested.

## Reference
- [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill), release `v2.6.0`, skill `design-taste-frontend`.
- Install in a trusted local checkout: `npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend`.
- Keep Astro 5, TypeScript, MDX, GitHub Pages and original SVG diagrams.

## Art direction
A precise engineering learning environment: technical editorial typography, purposeful diagrams, generous spacing and a consistent visual language between lessons and interactive labs. Keep the dark navy / mint / amber identity; avoid generic SaaS cards and decorative graphics that do not teach.

## Project-specific constraints
- Persian RTL and English LTR are first-class, complete experiences.
- Every visual should explain a concept, show a system relationship or support an experiment.
- Keep diagrams original, labeled and readable on phones.
- Preserve learning objectives, prerequisites, practice and demonstrable outcomes.
- Interactive labs must prioritize control clarity, state feedback, keyboard access and reduced motion.

## Review and acceptance
- Audit the homepage, curriculum page, one lesson and one interactive lab.
- Check 1440, 1024, 820, 768 and 390 widths.
- Verify RTL/LTR switching, SVG scaling, code blocks, focus states and touch targets.
- Run `npm run build` and existing CI checks; record browser QA evidence.


## First implementation pass — 2026-12-18

Scoped visual refinements have now been applied to `src/styles/global.css` on this branch. The changes tune the existing visual identity rather than replace it: type scale and line-height, spacing, component surfaces, hover behavior, focus-visible states, responsive rules and reduced-motion fallbacks. Product logic, content and the default branch were not changed.

Static stylesheet integrity check: balanced braces, strings and comments passed. Full build, real-browser viewport review and interaction QA remain pending; do not treat this pass as production-approved until those checks pass.
