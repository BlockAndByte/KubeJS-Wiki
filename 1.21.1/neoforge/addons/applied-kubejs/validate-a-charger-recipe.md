---
title: "Validate a charger recipe"
topic_id: addon.applied-kubejs.validate-a-charger-recipe
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.validate-a-charger-recipe.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_validate-a-charger-recipe.js`. Restart Minecraft.

## Syntax

`AE2Recipes.charger(input, result)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `input` | `'ae2:certus_quartz_crystal'` | Ingredient to process. |
| `result` | `'ae2:charged_certus_quartz_crystal'` | Item or stack produced by the recipe. |

`AE2Recipes.isValid(recipe)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | `recipe` | Recipe to check for validity. |

`charger(input, result)` builds a recipe object. `isValid(recipe)` asks the addon to check its structure.

## Example

```javascript
// Validate a charger recipe without registering a duplicate.
ServerEvents.loaded(event => {
	// Supply the input crystal and the charged output.
	const recipe = AE2Recipes.charger('ae2:certus_quartz_crystal', 'ae2:charged_certus_quartz_crystal')
	console.info('Valid charger: ' + AE2Recipes.isValid(recipe))
})
```

## What it does

The addon accepted the crystal charging recipe. This check does not register a second recipe or operate a charger.
