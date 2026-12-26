---
title: Read a barrel inventory
topic_id: core.server.world-slots
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-slots.example
section: Server scripts
related:
  - core.startup.block-hook-energy-check
  - core.startup.block-hook-energy-read
  - core.startup.block-hook-storage-insert
  - core.startup.block-hook-tank-read
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

## Syntax

`block.getInventory(side)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `side` | `'up'` | Face used to access the block. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:barrel'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Compare `block.inventory.slots` with the number of slots returned by `block.getInventory(side)` for the top face.

## Example

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-slots ' +
			(block.inventory.slots + ' / ' + block.getInventory('up').slots)
	)
})
```

## What it does

The barrel exposed 27 slots through both the default inventory and the top side.
