---
title: Set the silkworm chance for leaves
topic_id: addon.kubejs-ex-deorum.exdeorumkjs-crook
kind: guide
addon_id: kubejs-ex-deorum
folders:
  - server_scripts
examples:
  - addon.kubejs-ex-deorum.exdeorumkjs-crook.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Replace the original recipe using the values from Ex Deorum.

> Ex Deorum 4.0 reports a missing `ExDeorumKubeJsPlugin` at startup. The separate ExDeorumKJS 2601.2.0 plugin loaded and the world opened with this example. Check both plugin entries in the log when diagnosing registration problems.

## Syntax

`event.recipes.exdeorum.crook(result, predicate, chance).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `result` | `'exdeorum:silkworm'` | Item or stack produced by the recipe. |
| `predicate` | `ExDeorumKJS.blockTag('minecraft:leaves')` | Decides which values match. |
| `chance` | `0.01` | Probability of the outcome. |
| `id` | `'kubejs:example_crook'` | Recipe ID used to look up or replace this recipe. |

`crook(result, predicate, chance)` Match blocks in the leaves tag and set the silkworm chance to 0.01.

## Example

```javascript
// Recreate the existing recipe under a new ID.
ServerEvents.recipes(event => {
	// Remove the matching original recipe.
	event.remove({ id: 'exdeorum:crook/silkworm' })
	// Set the silkworm chance for leaves.
	// Output, input, chance.
	event.recipes.exdeorum.crook(
		'exdeorum:silkworm',
		ExDeorumKJS.blockTag('minecraft:leaves'),
		0.01
	).id('kubejs:example_crook')
})
```

## What it does

For a guaranteed drop, change the final chance argument from `0.01` to `1`. Breaking oak leaves with a bone crook then dropped one silkworm.

The leaves predicate uses a one percent chance for a silkworm. The replacement registered under its new ID.

## Issues

> The two-argument crook call omitted `chance`, so the recipe failed to load. Supply the chance as the third argument.
