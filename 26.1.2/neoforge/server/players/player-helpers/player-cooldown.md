---
title: Apply an item cooldown
topic_id: core.server.player-cooldown
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-cooldown.example
section: Server scripts
related:
  - core.server.player-wear-held
  - core.server.player-wear-equip
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an ice with your main hand. Read the result in the server log.

## Syntax

`player.addItemCooldown(itemId, ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:diamond_hoe'` | Item placed on cooldown. |
| `ticks` | `40` | Length of the item cooldown in game ticks. |

`player.cooldowns.isOnCooldown(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `stack` | Item stack to use. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:ice'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.addItemCooldown(itemId, ticks)` sets the delay by item ID. Pass a stack to `player.cooldowns.isOnCooldown(stack)` to check it.

`player.addItemCooldown('minecraft:diamond_hoe', 40)` Item, cooldown in ticks.

## Example

```javascript
// Match minecraft:ice, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:ice', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	// Store the is on cooldown result in before.
	const before = player.cooldowns.isOnCooldown(stack)
	// Item, cooldown in ticks.
	player.addItemCooldown('minecraft:diamond_hoe', 40)
	console.info(
		'player-cooldown ' + [before, player.cooldowns.isOnCooldown(stack)].join(' / ')
	)
})
```

## What it does

The hoe was ready before the call and on cooldown afterward. The server sent a cooldown packet for `minecraft:diamond_hoe` lasting 40 ticks.

A new cooldown replaced the previous one. With two ticks remaining, setting a one-tick cooldown made the hoe available after the next tick. Apples remained usable throughout.
