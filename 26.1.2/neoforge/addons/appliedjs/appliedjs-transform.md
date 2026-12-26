---
title: Register an explosion transformation
topic_id: addon.appliedjs.appliedjs-transform
kind: guide
addon_id: appliedjs
folders:
  - server_scripts
examples:
  - addon.appliedjs.appliedjs-transform.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use the dust variant of the entangled singularity recipe.

## Syntax

`event.recipes.ae2.transform(circumstance, result, ingredients).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `circumstance` | `TransformRecipe.EXPLOSION` | Condition under which the transformation takes place. |
| `result` | `'2x ae2:quantum_entangled_singularity'` | Item or stack produced by the recipe. |
| `ingredients` | `['ae2:singularity', '#c:dusts/ender_pearl']` | Ingredients consumed by the recipe. |
| `id` | `'kubejs:example_transform'` | Sets the recipe identifier. |

`event.recipes.ae2.transform(circumstance, result, ingredients)` uses an explosion to transform the singularity and ender pearl dust into two entangled singularities.

## Example

```javascript
// Replace the existing AE2 recipe without duplicating it.
ServerEvents.recipes(event => {
	// Remove the original by its exact ID.
	event.remove({ id: 'ae2:transform/entangled_singularity' })
	// Use the dust variant of the entangled singularity recipe.
	// Trigger, result, ingredients.
	event.recipes.ae2.transform(
		TransformRecipe.EXPLOSION,
		'2x ae2:quantum_entangled_singularity',
		['ae2:singularity', '#c:dusts/ender_pearl']
	).id('kubejs:example_transform')
})
```

## What it does

The explosion recipe produces two quantum entangled singularities. The separate pearl variant keeps its own ID. This example replaces the existing recipe with the same ingredients under a new ID.
