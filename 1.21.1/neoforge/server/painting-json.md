---
title: "Register a painting from JSON"
topic_id: core.server.painting-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.painting-json.example1
---

Save this in `kubejs/server_scripts/painting-json.js`. Restart Minecraft and open a world.

## Syntax

`event.createFromJson(id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'garden'` | Name of the new painting variant. |
| `data` | `{ width: 2, height: 1, asset_id: 'minecraft:pool' }` | Dimensions in blocks and the artwork ID. |

## Example

```javascript
// Select the painting variant registry and supply the registration callback.
ServerEvents.registry('painting_variant', event => {
	// Give the garden ID a two-block-wide painting using the pool artwork.
	event.createFromJson('garden', {
		width: 2,
		height: 1,
		asset_id: 'minecraft:pool'
	})
})
```

## What it does

Registers `kubejs:garden` with the vanilla `minecraft:pool` artwork. The painting is two blocks wide and one block high. Minecraft may ask you to confirm experimental settings when opening the world.
