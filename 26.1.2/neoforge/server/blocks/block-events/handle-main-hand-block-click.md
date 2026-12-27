---
title: Handle a main-hand block click
topic_id: core.server.handle-main-hand-block-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-main-hand-block-click.example
section: Server scripts
related:
  - core.server.sand-start
  - core.server.farmland-trampled
  - core.server.log-breaking
  - core.server.random-block-tick
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `BlockEvents.rightClicked` with a block ID and check the hand in the callback. Run this in a server script.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:crafting_table'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

`event.entity.inventory.add(Item.of('minecraft:diamond_hoe'))` Adds a diamond hoe to the interacting entity’s inventory.

## Example

```javascript
// Match minecraft:crafting_table, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:crafting_table', event => {
	if (event.level.clientSide || event.hand.name() !== 'MAIN_HAND') return
	// Get entity using the values below.
	event.entity.inventory.add(Item.of('minecraft:diamond_hoe'))
})
```

## What it does

A main-hand click on a crafting table gives one diamond hoe when the player has inventory space. Offhand clicks and clicks on stone do not grant the item.

## Related tasks

- [Cancel a farmland event](farmland-trampled.md)
