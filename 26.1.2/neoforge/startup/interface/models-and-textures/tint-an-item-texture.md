---
title: Tint an item texture
topic_id: core.startup.tint-an-item-texture
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tint-an-item-texture.example
section: Startup scripts
related:
  - core.startup.model-properties
  - core.client.model-tints
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.texture('minecraft:item/paper')`, `.color(0x477bff)`.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register blue_paper with the settings below.
	event.create('blue_paper').texture('minecraft:item/paper').color(0x477bff)
})
```

## What it does

Registers `kubejs:blue_paper` using the vanilla paper texture with a blue tint. The tint appears in the hotbar and when the item is held. Restart Minecraft, then run `/give @s kubejs:blue_paper` to see it.
