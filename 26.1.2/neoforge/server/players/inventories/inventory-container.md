---
title: Find the container behind a barrel
topic_id: core.server.inventory-container
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-container.example
section: Server scripts
related:
  - core.server.player-hands
  - core.server.inventory-local-find-match
  - core.server.inventory-local-find-first
  - core.server.player-give
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

## Syntax

`inv.asContainer()` can return `null`. This example reads the size from the block entity.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:barrel'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`inv.asContainer()`

## Example

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Read the clicked block inventory.
	const inv = block.inventory
	console.info(
		'inventory-container ' +
			[
				inv.asContainer() == null,
				block.entity.containerSize,
				inv.getBlock(block.level) == null
			].join(' / ')
	)
})
```

## What it does

The barrel handler returned `null` for both `asContainer()` and `getBlock(level)`. The block entity itself reported 27 slots.
