---
title: Inspect a barrel block entity
topic_id: core.server.world-barrel
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-barrel.example
section: Server scripts
related:
  - core.server.world-entity-data
  - core.startup.register-block-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:barrel'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Block.entity(id).check(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:barrel'` | Entity type selected by the modifier. |
| `block` | `block` | Block to use. |

## Example

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-barrel ' +
			(block.entityId +
				' / ' +
				Block.entity('minecraft:barrel').check(block) +
				' / ' +
				// Key, fallback.
				block.entityData.getStringOr('id', 'unset') +
				' / ' +
				(block.entity != null))
	)
})
```

## What it does

The barrel ID and entity predicate matched and the block entity existed. The `id` field in the returned data was absent, so the fallback printed `unset`.
