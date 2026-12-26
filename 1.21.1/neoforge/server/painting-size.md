---
title: "Set the size of a painting"
topic_id: core.server.painting-size
kind: guide
folders:
  - server_scripts
examples:
  - core.server.painting-size.example1
---

Save this in `kubejs/server_scripts/painting-size.js`. Restart Minecraft and open a world.

## Syntax

`event.create(id).size(width, height).assetId(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'postcard'` | Registry name for the new entry. |
| `width` | `1` | Width in blocks. |
| `height` | `1` | Height in blocks. |
| `assetId.id` | `'minecraft:kebab'` | Identifies the asset used by this entry. |

## Example

```javascript
// Select the painting variant registry and supply the registration callback.
ServerEvents.registry('painting_variant', event => {
	// Set the width and height to one block each.
	event.create('postcard').size(1, 1).assetId('minecraft:kebab')
})
```

## What it does

Registers `kubejs:postcard` with the vanilla `minecraft:kebab` artwork. It occupies one block. Minecraft may ask you to confirm experimental settings when opening the world.
