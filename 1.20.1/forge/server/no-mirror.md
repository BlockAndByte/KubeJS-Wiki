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
