---
title: "Read statistics for an item or entity type"
topic_id: core.server.stats-by-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stats-by-type.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/stats-by-type.js`

```javascript
// Read statistics for an item or entity type.
ServerEvents.loaded(event => {
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	const S = Java.loadClass('net.minecraft.stats.Stats')
	const s = p.stats
	const stone = Java.loadClass('net.minecraft.world.level.block.Blocks').STONE
	const tool = Item.of('minecraft:diamond_hoe').item
	const zombie = Java.loadClass('net.minecraft.world.entity.EntityType').ZOMBIE
	// Read statistics for an item or entity type.
	s.set(S.BLOCK_MINED.get(stone), 1)
	// Read statistics for an item or entity type.
	s.set(S.ITEM_CRAFTED.get(tool), 2)
	// Read statistics for an item or entity type.
	s.set(S.ITEM_USED.get(tool), 3)
	// Read statistics for an item or entity type.
	s.set(S.ITEM_BROKEN.get(tool), 4)
	// Read statistics for an item or entity type.
	s.set(S.ITEM_PICKED_UP.get(tool), 5)
	// Read statistics for an item or entity type.
	s.set(S.ITEM_DROPPED.get(tool), 6)
	// Read statistics for an item or entity type.
	s.set(S.ENTITY_KILLED.get(zombie), 7)
	// Read statistics for an item or entity type.
	s.set(S.ENTITY_KILLED_BY.get(zombie), 8)

	console.info(
		'CORE1201 types ' +
			[
				s.getBlocksMined(stone),
				s.getItemsCrafted(tool),
				s.getItemsUsed(tool),
				s.getItemsBroken(tool),
				s.getItemsPickedUp(tool),
				s.getItemsDropped(tool),
				s.getKilled(zombie),
				s.getKilledBy(zombie)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 control ' +
			[s.getItemsUsed(Item.of('minecraft:iron_hoe').item)].join('/') +
			' END'
	)
})
```

## What it does

On `player.stats`, pass an item to `getItemsCrafted`, `getItemsUsed`, `getItemsBroken`, `getItemsPickedUp` or `getItemsDropped`. The diamond hoe's use count was four while an iron hoe's was zero. Use `getBlocksMined` with a block. For an entity type, `getKilled` counts kills by the player and `getKilledBy` counts the reverse.
