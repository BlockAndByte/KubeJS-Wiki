---
title: "Change individual block faces"
topic_id: core.startup.face-textures
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.face-textures.example1
---

Save this in `kubejs/startup_scripts/face-textures.js`. Restart the server.

## Syntax

`event.create(id).textureAll(textureAll).textureSide(face, id).texture(face, texture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'timber'` | Registry name for the new entry. |
| `textureAll` | `'minecraft:block/oak_log'` | Texture resource shared by every face. |
| `textureSide.face` | `'up'` | Face on which to apply the texture. |
| `textureSide.id` | `'minecraft:block/oak_log_top'` | Resource identifier of the texture to use. |
| `texture.face` | `'north'` | Face on which to apply the texture. |
| `texture` | `'minecraft:block/birch_log'` | Resource location of the texture. |

`.textureSide(face, id)` replaces one face of a block model after the shared texture is assigned. This example belongs in the block registry.

## Example

```javascript
// Select the block registry and supply its callback.
StartupEvents.registry('block', event => {
	// Give every face the oak log texture.
	event.create('timber').textureAll('minecraft:block/oak_log')
		// Override the upper face with oak end grain.
		.textureSide('up','minecraft:block/oak_log_top')
		// Set the north texture key to birch bark.
		.texture('north','minecraft:block/birch_log')
})
```

### Example with optional settings

Replace `event.create('timber')` with the following expression. Keep the rest of the chain in place.

`event.create('timber').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The top face used oak end grain, north used birch bark and east retained the oak log texture.
