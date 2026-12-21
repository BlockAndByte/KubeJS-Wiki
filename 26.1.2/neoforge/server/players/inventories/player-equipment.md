---
title: Set entity equipment
topic_id: core.server.player-equipment
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-equipment.example
section: Server scripts
related:
  - core.server.inventory-local-limit
  - core.server.player-slot
  - core.server.inventory-insert
  - core.server.inventory-extract
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Start with an empty inventory. Read the result in the server log.

## Syntax

`player.headArmorItem` reads or replaces the helmet. Chest, leg and foot slots have separate properties.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	if (!player.inventory.empty) return
	player.headArmorItem = 'minecraft:iron_helmet'
	player.chestArmorItem = 'minecraft:iron_chestplate'
	player.legsArmorItem = 'minecraft:iron_leggings'
	player.feetArmorItem = 'minecraft:iron_boots'
	// Set the initial result value.
	const result = [
		player.headArmorItem.id,
		player.chestArmorItem.id,
		player.legsArmorItem.id,
		player.feetArmorItem.id
	].join(' / ')
	player.headArmorItem = Item.empty
	player.chestArmorItem = Item.empty
	player.legsArmorItem = Item.empty
	player.feetArmorItem = Item.empty
	console.info('player-equipment ' + result)
})
```

## What it does

With an empty inventory, temporarily equips a complete iron armor set. The script reads all four slots and removes the example armor before printing the IDs.
