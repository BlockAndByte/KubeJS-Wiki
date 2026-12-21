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

`kubejs/server_scripts/stats-by-type.js`

## Syntax

`s.getItemsUsed(item)` takes the underlying item. Compare the diamond hoe with the unused iron hoe.

## Example

```javascript
// Read statistics for an item or entity type.
ServerEvents.loaded(event => {
	// Get a Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	// Load statistic types.
	const S = Java.loadClass('net.minecraft.stats.Stats')
	// Read their counters.
	const s = p.stats
	// Select stone for mining.
	const stone = Java.loadClass('net.minecraft.world.level.block.Blocks').STONE
	// Use the diamond hoe for item counts.
	const tool = Item.of('minecraft:diamond_hoe').item
	// Use zombies for kill counts.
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
		'types ' +
			[
				s.getBlocksMined(stone),
				s.getItemsCrafted(tool),
				s.getItemsUsed(tool),
				s.getItemsBroken(tool),
				s.getItemsPickedUp(tool),
				s.getItemsDropped(tool),
				s.getKilled(zombie),
				s.getKilledBy(zombie)
			].join('/')
	)
	console.info(
		'control ' +
			[s.getItemsUsed(Item.of('minecraft:iron_hoe').item)].join('/')
	)
})
```

## What it does

On `player.stats`, pass an item to `getItemsCrafted`, `getItemsUsed`, `getItemsBroken`, `getItemsPickedUp` or `getItemsDropped`. The diamond hoe's use count was four while an iron hoe's was zero. Use `getBlocksMined` with a block. For an entity type, `getKilled` counts kills by the player and `getKilledBy` counts the reverse.
