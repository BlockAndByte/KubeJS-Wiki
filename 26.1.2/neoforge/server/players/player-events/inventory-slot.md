---
title: Track a feather entering a slot
topic_id: core.server.inventory-slot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-slot.example
section: Server scripts
related:
  - core.server.chest-close
  - core.server.chest-open
  - core.server.inventory-close
  - core.server.inventory-open
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.inventoryChanged(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:feather'` | Item whose inventory interaction triggers the listener. |
| `callback` | `event => { … }` | Runs when `PlayerEvents.inventoryChanged` fires. |

The example reads `event.entity` from the callback parameter.

## Example

```javascript
// Handle PlayerEvents.inventoryChanged with the callback below.
// Filter, event handler.
PlayerEvents.inventoryChanged('minecraft:feather', event => {
	console.info(
		'inventoryChanged ' +
			event.entity.name.string +
			' ' +
			event.item.id +
			' slot=' +
			event.slot
	)
})
```

## What it does

Giving the player a feather with the first two hotbar slots occupied logged slot `2`. Slot indices start at zero.

Placing a feather in the first hotbar slot logged `minecraft:feather` and slot `0`.
