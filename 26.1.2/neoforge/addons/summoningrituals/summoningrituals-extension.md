---
title: Extend an altar pattern
topic_id: addon.summoningrituals.summoningrituals-extension
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-extension.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Define the main block pattern before adding the extension. Use this flint and steel example on its own.

## Syntax

`.blockPatternExtension(callback)` defines an additional pattern. The first pattern places stone at X +1 and the extension places gold at X −1 relative to the altar.

## Example

```javascript
// Define the main block pattern before adding the extension.
ServerEvents.recipes(event => {
	// Use flint to start the ritual and an iron ingot as the input.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		// Offset, block.
		.blockPattern(b => b.block([1, 0, 0], 'minecraft:stone'))
		// Offset, block.
		.blockPatternExtension(b => b.block([-1, 0, 0], 'minecraft:gold_block'))
		.id('kubejs:altar_extension')
})
```

## What it does

The recipe retained stone and gold in separate patterns on opposite sides of the altar.
