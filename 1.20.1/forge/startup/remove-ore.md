---
title: "Remove ore by block in one biome"
topic_id: core.startup.remove-ore
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-ore.example1
---

Save this in `kubejs/startup_scripts/remove-ore.js`. Restart the server.

## Syntax

`event.removeOres(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `settings => { … }` | Selects ore features to remove during world generation. |

`event.removeOres(callback)` selects ores by block and biome. Check the generation step when comparing entries.

## Example

```javascript
// Select the world generation removal event.
WorldgenEvents.remove(event => {
	// Select the biome and ore block to remove.
	event.removeOres(settings => {
		settings.biomes='minecraft:birch_forest'
		settings.blocks='minecraft:diamond_ore'
	})
})
```

## What it does

In the birch forest generation settings the regular diamond feature disappeared while the middle iron feature remained.

The check compares loaded biome generation settings. To evaluate ore distribution, examine newly generated terrain separately.

## Related tasks

- [Limit removal by generation step](ore-layer.md)
- [Compare removing entire features](remove-every-feature.md)
