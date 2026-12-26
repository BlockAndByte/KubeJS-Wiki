---
title: Inspect an entity team
topic_id: core.server.entity-team
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-team.example
section: Server scripts
related:
  - core.planned.cross-dimension-transfer
  - core.server.entity-types
  - core.server.entity-alias-distance-to
  - core.server.entity-distance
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
		'entity-team ' +
			[
				mob.teamId == null,
				mob.teamName == null,
				mob.onScoreboardTeam,
				mob.isOnScoreboardTeam('example'),
				mob.passengers.size()
			].join(' / ')
	)
})
```

## What it does

For a newly created chicken, neither team value compared equal to `null`, both membership checks were false and the passenger list was empty.
