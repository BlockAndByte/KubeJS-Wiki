---
title: Keep a diamond’s name when energizing it
topic_id: addon.powahjs.powah-orb-copy
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-orb-copy.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Name a diamond Orchard in an anvil and use it in the energizing orb. The method copies component changes from the first input, so other modified components can transfer too.

## Syntax

`event.copyComponentsFromInput(copyComponentsFromInput)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `copyComponentsFromInput` | `0` | Index of the input whose components are copied, starting at zero. |

During `PowahEvents.energizingComplete`, call `event.copyComponentsFromInput(0)` to use the first input as the component source.

## Example

```javascript
// Transfer the diamond's component changes to the finished crystal.
PowahEvents.energizingComplete(event => {
	// Limit the transfer to the niotic crystal recipe.
	if (String(event.recipeId) === 'powah:energizing/niotic_crystal') {
		// Copy component changes from input slot zero.
		event.copyComponentsFromInput(0)
	}
})
```

## What it does

The niotic crystal kept the name Orchard. The same name on an emerald did not transfer to its spirited crystal because the recipe ID differed.
