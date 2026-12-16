---
layout: wiki
title: "Identify a living entity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	console.info(
		'entity-types ' +
			[
				mob.isPlayer(),
				mob.isServerPlayer(),
				mob.isClientPlayer(),
				mob.isItem(),
				mob.isFrame(),
				mob.isLiving(),
				mob.isMonster(),
				mob.isAnimal(),
				mob.isAmbientCreature(),
				mob.isWaterCreature(),
				mob.isPeacefulCreature()
			].join(' / ')
	)
})
```

## What it does

Creates a chicken object from the clicked oak log. The animal and peaceful-creature checks returned true. The other checks returned false.

## Issues

> `isLiving()` returned false for this chicken. The same method returned true on a player. Do not use it alone to identify mobs on this build.
