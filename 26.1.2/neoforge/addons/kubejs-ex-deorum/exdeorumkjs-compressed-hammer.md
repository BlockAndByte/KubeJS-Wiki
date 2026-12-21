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

## Syntax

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

The compressed hammer recipe specifies nine crushed blackstone. The replacement registered under its new ID.

## Issues

> The two-argument compressed hammer call omitted `result_amount`, so the recipe failed to load. Supply the amount as the third argument.
