---
title: Identify a living entity
topic_id: core.server.entity-types
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-types.example
section: Server scripts
related:
  - core.planned.cross-dimension-transfer
  - core.server.entity-team
  - core.server.entity-alias-distance-to
  - core.server.entity-alias-same-team
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`block.createEntity(entityType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:chicken'` | Entity type to create. |

`block.createEntity('minecraft:chicken')` Create the entity used by this example.

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	console.info(
		'entity-types ' +
			[
				mob.player,
				mob.serverPlayer,
				mob.clientPlayer,
				mob.isItem(),
				mob.frame,
				mob.living,
				mob.monster,
				mob.animal,
				mob.ambientCreature,
				mob.waterCreature,
				mob.peacefulCreature
			].join(' / ')
	)
})
```

## What it does

Creates a chicken object from the clicked oak log. The animal and peaceful-creature checks returned true. The other checks returned false.

## Issues

> `isLiving()` returned false for this chicken. The same method returned true on a player. Do not use it alone to identify mobs on this build.
