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

## Syntax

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

The leaves predicate uses a one percent chance for a silkworm. The replacement registered under its new ID.

## Issues

> The two-argument crook call omitted `chance`, so the recipe failed to load. Supply the chance as the third argument.
