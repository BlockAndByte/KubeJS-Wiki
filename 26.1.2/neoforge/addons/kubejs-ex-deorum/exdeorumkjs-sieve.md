---
title: Sieve crushed blackstone for ancient debris
topic_id: addon.kubejs-ex-deorum.exdeorumkjs-sieve
kind: guide
addon_id: kubejs-ex-deorum
folders:
  - server_scripts
examples:
  - addon.kubejs-ex-deorum.exdeorumkjs-sieve.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Replace the original recipe using the values from Ex Deorum.

> Ex Deorum 4.0 reports a missing `ExDeorumKubeJsPlugin` at startup. The separate ExDeorumKJS 2601.2.0 plugin loaded and the world opened with this example. Check both plugin entries in the log when diagnosing registration problems.

## Syntax

`event.recipes.exdeorum.sieve(result, input, mesh, amount, handOnly).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `result` | `'minecraft:ancient_debris'` | Item or stack produced by the recipe. |
| `input` | `'exdeorum:crushed_blackstone'` | Ingredient to process. |
| `mesh` | `'exdeorum:diamond_mesh'` | Mesh used to sift the material. |
| `amount` | `ExDeorumKJS.binomial(1, 0.06)` | Number provider that determines how many items drop. |
| `handOnly` | `false` | Restricts the recipe to hand operation. |
| `id` | `'kubejs:example_sieve'` | Recipe ID used to look up or replace this recipe. |

`sieve(result, input, mesh, amount, handOnly)` Supply a binomial amount with one trial and a probability of 0.06. The last flag allows more than hand sieving.

## Example

```javascript
// Recreate the existing recipe under a new ID.
ServerEvents.recipes(event => {
	// Remove the matching original recipe.
	event.remove({ id: 'exdeorum:sieve/crushed_blackstone/diamond/ancient_debris' })
	// Sieve crushed blackstone for ancient debris.
	// Output, input, mesh, quantity provider, hand only.
	event.recipes.exdeorum.sieve(
		'minecraft:ancient_debris',
		'exdeorum:crushed_blackstone',
		'exdeorum:diamond_mesh',
		// Trials, probability.
		ExDeorumKJS.binomial(1, 0.06),
		false
	).id('kubejs:example_sieve')
})
```

## What it does

The diamond mesh recipe specifies one trial at six percent probability. The final argument leaves the hand-only restriction off. The oak sieve accepted crushed blackstone and a diamond mesh. Two completed rolls gave no ancient debris at six percent. To test a guaranteed hand-sieving result, use `ExDeorumKJS.binomial(1, 1)` and set the last argument to `true`. Both completed rolls then dropped one ancient debris each. This test did not measure automated sieving.

## Issues

> The three-argument sieve call omitted `result_amount`, so the recipe failed to load. Supply an amount provider as the fourth argument.
