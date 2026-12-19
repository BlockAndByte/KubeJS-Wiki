---
title: Check time with a JSON loot condition
topic_id: addon.lootjs.check-time-with-a-json-loot-condition
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.check-time-with-a-json-loot-condition.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.matchCustomCondition({
			condition: 'minecraft:time_check',
			clock: 'minecraft:overworld',
			period: 1,
			value: 0
		})
		.addLoot('minecraft:gold_nugget')
})
```

The period-one clock check matches zero. Matching zero adds a gold nugget. Matching one adds nothing.

## Issues

> LootJS 26.1.2-4.0.0 reports `matchTime()` as unsupported. The JSON condition above works with the explicit world clock.
>
> `triggerExplosion()` produced no explosion during a loot roll. The same test detected both explosion events when it triggered an explosion directly through Minecraft.
>
> In exact-piece mode, `matchStructure()` can miss a structure when the loot origin has a fractional negative coordinate. The test matched the structure at the integer origin of the block and missed at a fractional negative Y position inside that same block.
