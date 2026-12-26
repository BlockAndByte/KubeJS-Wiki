---
title: "Lock a shaped recipe to its original layout"
topic_id: core.recipes.pin-pattern
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.pin-pattern.example1
---

Save this in `kubejs/server_scripts/pin-pattern.js`. Start the server.

## Syntax

`event.shaped(output, pattern, key).noMirror().noShrink().id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_hoe'` | The item or stack produced by the recipe. |
| `pattern` | Array shown in the example | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{D:'minecraft:diamond',S:'minecraft:stick'}` | Maps each letter in the pattern to an ingredient. |
| `id` | `'minecraft:diamond_hoe'` | Sets the recipe identifier. |

The first call prevents reflection. The second keeps the blank right column so the pattern fills all three columns.

## Example

```javascript
// Handle crafting recipes.
ServerEvents.recipes(event=>{
	// Remove the vanilla diamond hoe recipe.
	event.remove({id:'minecraft:diamond_hoe'})
	// Pass the diamond hoe output, three pattern rows and symbol map.
	event.shaped('minecraft:diamond_hoe',[
		'DD ',
		' S ',
		' S '
	// Map D to diamond and S to stick, disable mirroring and trimming, then reuse the vanilla ID.
	],{D:'minecraft:diamond',S:'minecraft:stick'}).noMirror().noShrink().id('minecraft:diamond_hoe')
})
```

## What it does

Keeping the blank column and disabling mirroring fixed the vanilla diamond hoe to the displayed position. Moving its head to the right or reversing the handle failed. A default iron hoe pattern accepted all four arrangements.
