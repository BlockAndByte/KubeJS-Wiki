---
title: "Register a multiblock pattern"
topic_id: addon.kubejs-natures-aura.register-a-multiblock-pattern
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-natures-aura.register-a-multiblock-pattern.example1
---

Requires [KubeJS Nature’s Aura 1.0.3](overview.md).

Save this in `kubejs/startup_scripts/kubejs-natures-aura_register-a-multiblock-pattern.js`. Restart Minecraft.

## Syntax

`createMultiblock(id, layers, ...pairs)` expects an array of layers. Each layer contains rows. Follow the pattern with character and block pairs.

## Example

```javascript
// Register a flat stone pad with a gold center.
NaturesAuraEvents.init(event => {
	// Keep the pattern keys as Java characters for the multiblock API.
	const Chars = Java.loadClass('com.google.common.primitives.Chars')
	// Store the keys and blocks together without converting characters to numbers.
	const pairs = new (Java.loadClass('java.util.ArrayList'))()
	// Use character codes 48 for the center marker 0 and 83 for S.
	pairs.addAll(Chars.asList([48, 83]))
	// Insert the center block after the first key.
	pairs.add(1, Blocks.GOLD_BLOCK)
	pairs.add(Blocks.STONE)
	// Supply the ID, layers and rows, then each symbol and its block.
	event.createMultiblock('kubejs:stone_pad', [
		['SSS', 'S0S', 'SSS']
	], pairs.toArray())
})
```

## What it does

The registry stored a three-by-three pad one block high with nine matching positions. The script registers a pattern without placing blocks in the world.
