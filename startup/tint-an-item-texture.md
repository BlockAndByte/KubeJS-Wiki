---
layout: wiki
title: "Tint an item texture"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register blue_paper with the settings below.
	event.create('blue_paper').texture('minecraft:item/paper').color(0x477bff)
})
```

## What it does

Registers `kubejs:blue_paper` using the vanilla paper texture with a blue tint. The tint appears in the hotbar and when the item is held. Restart Minecraft, then run `/give @s kubejs:blue_paper` to see it.
