---
title: Register a larger essentia jar
topic_id: addon.kubejs-thaumaturge.thaumaturge-jar-capacity
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - startup_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-jar-capacity.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Register a jar with room for 500 units of essentia. Restart the game after saving the startup script.

## Syntax

`event.create(id, type).capacity(amount).sideTexture(sideTexture).topTexture(value).bottomTexture(bottomTexture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:large_jar'` | The registry name for the new entry. |
| `type` | `'thaumaturge:jar'` | Selects the builder type. |
| `amount` | `500` | Maximum amount the storage can hold. |
| `sideTexture` | `'minecraft:block/glass'` | Texture used on the sides. |
| `value` | `'minecraft:block/iron_block'` | Texture resource for the upper face. |
| `bottomTexture` | `'minecraft:block/stone'` | Texture used on the bottom. |

## Example

```javascript
// Register a custom jar block.
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Set its capacity and choose the three surface textures.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:large_jar', 'thaumaturge:jar')
		.capacity(500)
		.sideTexture('minecraft:block/glass')
		.topTexture('minecraft:block/iron_block')
		.bottomTexture('minecraft:block/stone')
})
```

## What it does

The registered block reports a capacity of 500 and stores the selected side, top and bottom texture IDs.
