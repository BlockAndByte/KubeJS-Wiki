---
layout: wiki
title: "Inspect an entity team"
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
		'entity-team ' +
			[
				mob.getTeamId() == null,
				mob.getTeamName() == null,
				mob.isOnScoreboardTeam(),
				mob.isOnScoreboardTeam('example'),
				mob.getPassengers().size()
			].join(' / ')
	)
})
```

## What it does

For a newly created chicken, neither team value compared equal to `null`, both membership checks were false and the passenger list was empty.
