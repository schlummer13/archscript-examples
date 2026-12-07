# Code drift: the model says one thing, the imports another

The model maps each element to a folder with `code`. The action reads the imports and
reports dependencies between elements that the model has no relation for.

Here the model says the Web Shop only talks to the Order API, but
[`apps/web/checkout.ts`](apps/web/checkout.ts) imports the database client directly.
The action reports that as a warning on the right line of the model, on every push.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="model.archs-dark.svg">
  <img src="model.archs.svg" alt="Model of the shop: Web Shop, Order API, Orders DB">
</picture>

Article: [Your Architecture Model Will Drift. Here's How to Catch It](https://archscript.dev/blog/architecture-model-drift/?ref=github-examples)

---

Diagrams in this folder are drawn by [archscript-action](https://github.com/schlummer13/archscript-action) on every push. Edit the `.archs` file, not the SVG.
