---
title: Move an altar item output
topic_id: addon.summoningrituals.summoningrituals-offset
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-offset.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Set the item output two blocks above the altar. Use this flint and steel example on its own.

## Syntax

`SummoningItem.of(value).offset(offset)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:flint_and_steel'` | Item to summon as part of the ritual. |
| `offset` | `[0, 2, 0]` | Distance or displacement from the original position. |

`.offset([x, y, z])` sets the output position relative to the altar. A positive Y offset moves it up.

## Example

```javascript
// Set the item output two blocks above the altar.
ServerEvents.recipes(event => {
	// Use flint to start the ritual and an iron ingot as the input.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel').offset([0, 2, 0]))
		.id('kubejs:altar_offset')
})
```

## What it does

The recipe stored a vertical offset of two blocks on the flint and steel output.
