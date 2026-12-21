---
title: Check whether a slot accepts or releases items
topic_id: core.server.check-slot-permissions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.check-slot-permissions.example
section: Server scripts
related:
  - core.server.server-snapshots
  - core.server.inventory-local-validate
  - core.server.inventory-local-clear-all
  - core.server.inventory-local-clear-match
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click brown concrete with your main hand. The example uses a temporary container and writes its results to the server log.

## Syntax

`slot.mayPlace(stack)` and `slot.mayPickup(player)` check permissions. Only `slot.remove(amount)` takes items out here.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:brown_concrete'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the check when a player uses brown concrete.
// Match minecraft:brown_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:brown_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the vanilla container type.
	const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
	// Load the KubeJS slot wrapper.
	const Slot = Java.loadClass('dev.latvian.mods.kubejs.gui.InventoryKJSSlot')
	// Keep the example separate from the player's inventory.
	const box = new Container['(int)'](2)
	// Use the second slot of the temporary container.
	// Inventory, slot index, x, y.
	const slot = new Slot(box, 1, 0, 0)
	console.info('RESULT slotaccess.empty ' + [slot.mayPlace(Item.empty), slot.mayPickup(event.player)].join('/'))
	// Prepare a stack to test insertion and extraction.
	const apples = Item.of('4x minecraft:apple')
	console.info('RESULT slotaccess.place ' + slot.mayPlace(apples))
	slot.set(apples)
	console.info('RESULT slotaccess.pickup ' + [slot.mayPickup(event.player), box.getItem(1).getCount()].join('/'))
	console.info('RESULT slotaccess.take ' + [slot.remove(2).getCount(), slot.item.getCount()].join('/'))
	console.info('RESULT slotaccess.end ' + [slot.remove(9).getCount(), slot.mayPickup(event.player), box.empty].join('/'))
})
```

## What it does

An empty stack cannot be placed and an empty slot cannot be picked up. The slot accepts four apples. Checking pickup permission leaves the count unchanged. Removing two leaves two. Asking for nine more returns only the two available and leaves the container empty.
