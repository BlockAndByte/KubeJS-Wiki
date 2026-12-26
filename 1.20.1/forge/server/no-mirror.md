---
title: "Prevent a mirrored recipe"
topic_id: core.recipes.no-mirror
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.no-mirror.example1
---

Save this in `kubejs/server_scripts/no-mirror.js`. Start the server.

## Syntax

`event.shaped(output, pattern, key).noMirror().id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_hoe'` | The item or stack produced by the recipe. |
| `pattern` | Array shown in the example | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{D:'minecraft:diamond',S:'minecraft:stick'}` | Maps each letter in the pattern to an ingredient. |
| `id` | `'minecraft:diamond_hoe'` | Sets the recipe identifier. |

Disallow the reflected pattern. To preserve the empty column too, [combine both modifiers](pin-pattern.md).

## Example

```javascript
// Handle crafting recipes.
ServerEvents.recipes(event=>{
	// Remove the original diamond hoe recipe.
	event.remove({id:'minecraft:diamond_hoe'})
	// Pass the diamond hoe output, pattern rows and ingredient map.
	event.shaped('minecraft:diamond_hoe',[
		'DD ',
		' S ',
		' S '
	// Map D to diamond and S to stick, disable mirroring and reuse the vanilla ID.
	],{D:'minecraft:diamond',S:'minecraft:stick'}).noMirror().id('minecraft:diamond_hoe')
})
```

## What it does

With only `noMirror()`, Minecraft trimmed the empty right column. The hoe could shift one square to the right but the handle still had to sit under the right diamond.
