---
title: Capture and restore inventory contents
topic_id: core.server.player-snapshot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-snapshot.example
section: Server scripts
related:
  - core.server.player-held
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

**Use a disposable test world.** Start with an empty inventory. This creates a diamond hoe and temporarily clears your inventory. Right-click a cyan concrete with your main hand. Read the result in the server log.

## Syntax

`player.captureInventory(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `false` | Controls how inventory capture handles the original items. With false the tested items were removed and returned in the snapshot. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cyan_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.captureInventory(false)` **clears the inventory** and returns its contents. Restore the items yourself.

`player.captureInventory(false)` Move the items to a temporary container without queuing restoration.

## Example

```javascript
// Match minecraft:cyan_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:cyan_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.inventory.empty) return
	// Index, stack.
	player.inventory.setItem(0, Item.of('minecraft:diamond_hoe'))
	// Move the items to a temporary container without queuing restoration.
	const contents = player.captureInventory(false)
	// Check whether capture emptied the inventory.
	const cleared = player.inventory.empty
	// Index, stack.
	player.inventory.setItem(0, contents.removeItemNoUpdate(0))
	console.info('player-snapshot ' + (cleared + ' / ' + player.inventory.getItem(0).id))
})
```

## What it does

Runs with an empty inventory. It places a diamond hoe in slot zero, captures the non-equipment contents and confirms the inventory was cleared. It then takes the hoe out of the captured container and puts it back in slot zero.

## Capture options

Both `captureInventory(false)` and `captureInventory(true)` clear the player's non-equipment slots and return copies of their original contents. The checked slots kept their indices in the returned container. Equipped armor stayed in place.

Passing `true` also queues the original items for restoration. Editing the returned stack did not alter the queued copy.

In the tested logout event, KubeJS restored the queued stacks before `PlayerEvents.loggedOut` ran. It replaced the non-equipment inventory, cleared a slot that had been empty at capture time, kept armor equipped, and consumed the queue entry. The restoration function is internal. A script can use the returned container for manual restoration.

With `captureInventory(false)`, the returned container had 36 slots. The selected hotbar index stayed at 8. Slot 8 and the final slot, 35, were cleared and could be restored manually. The offhand and cursor kept their items. No logout restoration was queued.
