---
title: "Set the waxed form of a block"
topic_id: core.server.wax-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.wax-block.example1
---

Save this in `kubejs/server_scripts/wax-block.js`. Restart Minecraft and open a world.

## Syntax

`event.setWaxable(from, to)`

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `from` | `'minecraft:stone'` | Block before waxing. |
| `to` | `'minecraft:polished_andesite'` | Block recorded as its waxed form. |

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Map the stone block to polished andesite when waxed.
	event.setWaxable('minecraft:stone', 'minecraft:polished_andesite')
})
```

## What it does

Maps stone to polished andesite. Copper keeps its waxed copper entry. The map alone does not confirm a honeycomb interaction.
