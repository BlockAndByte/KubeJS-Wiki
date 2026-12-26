---
title: Change entity motion
topic_id: core.server.entity-motion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-motion.example
section: Server scripts
related:
  - core.server.entity-alias-add-vector
  - core.server.entity-undead
  - core.server.entity-alias-clear-fire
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

Set `motionX`, `motionY` and `motionZ` separately to change individual velocity components.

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
	mob.motionX = 0.25
	mob.motionY = 0.5
	mob.motionZ = -0.25
	console.info(
		'entity-motion ' + [mob.motionX, mob.motionY, mob.motionZ].join(' / ')
	)
})
```

## What it does

Sets three velocity components on a new chicken object and reads them back. This checks the stored values without spawning the chicken.
