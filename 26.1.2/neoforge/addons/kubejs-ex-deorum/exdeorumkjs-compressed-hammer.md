---
title: Hammer compressed blackstone
topic_id: addon.kubejs-ex-deorum.exdeorumkjs-compressed-hammer
kind: guide
addon_id: kubejs-ex-deorum
folders:
  - server_scripts
examples:
  - addon.kubejs-ex-deorum.exdeorumkjs-compressed-hammer.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Replace the original recipe using the values from Ex Deorum.

> Ex Deorum 4.0 reports a missing `ExDeorumKubeJsPlugin` at startup. The separate ExDeorumKJS 2601.2.0 plugin loaded and the world opened with this example. Check both plugin entries in the log when diagnosing registration problems.

## Syntax

`event.recipes.exdeorum.compressed_hammer(result, input, amount).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `result` | `'exdeorum:crushed_blackstone'` | Item or stack produced by the recipe. |
| `input` | `'#exdeorum:compressed/blackstone'` | Ingredient to process. |
| `amount` | `ExDeorumKJS.constant(9)` | Number provider that determines how many items drop. |
| `id` | `'kubejs:example_compressed_hammer'` | Recipe ID used to look up or replace this recipe. |

`compressed_hammer(result, input, amount)` Supply the compressed block tag as the input and a constant result count of nine.

## Example

```javascript
// Recreate the existing recipe under a new ID.
ServerEvents.recipes(event => {
	// Remove the matching original recipe.
	event.remove({ id: 'exdeorum:compressed_hammer/crushed_blackstone' })
	// Hammer compressed blackstone.
	// Output, input, quantity provider.
	event.recipes.exdeorum.compressed_hammer(
		'exdeorum:crushed_blackstone',
		'#exdeorum:compressed/blackstone',
		ExDeorumKJS.constant(9)
	).id('kubejs:example_compressed_hammer')
})
```

## What it does

The compressed hammer recipe specifies nine crushed blackstone. Breaking `exdeorum:compressed_blackstone` with a compressed diamond hammer dropped nine individual units of crushed blackstone in one stack.

## Issues

> The two-argument compressed hammer call omitted `result_amount`, so the recipe failed to load. Supply the amount as the third argument.
