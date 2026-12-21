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

`builder.size(width, height)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `width` | `1` | Width in blocks. |
| `height` | `1` | Height in blocks. |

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
