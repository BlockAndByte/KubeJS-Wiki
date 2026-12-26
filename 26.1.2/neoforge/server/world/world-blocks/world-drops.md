---
title: Inspect possible log drops
topic_id: core.server.world-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-drops.example
section: Server scripts
related:
  - core.server.world-neighbors
  - core.server.world-dimension
  - core.server.world-light
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:iron_axe'` | Item ID or stack used to create the stack. |

`Item.of(value).getHarvestSpeed(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:iron_axe'` | Item ID or stack used to create the stack. |
| `block` | `block` | Block to use. |

`block.getDrops(event.player, Item.of('minecraft:iron_axe'))` Entity, held item.

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-drops ' +
			(block.drops.get(0).id +
				' / ' +
				// Entity, held item.
				block.getDrops(event.player, Item.of('minecraft:iron_axe')).get(0).id +
				' / ' +
				Item.of('minecraft:iron_axe').getHarvestSpeed(block))
	)
})
```

## What it does

Both drop previews returned an oak log. The iron axe reported a harvest speed of 6 against this block. The script leaves the log in place.
