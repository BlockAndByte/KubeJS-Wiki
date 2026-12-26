---
title: "Apply an item cooldown"
topic_id: core.server.cooldown
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cooldown.example1
---

Save this in `kubejs/server_scripts/cooldown.js` and join the world after the server loads the script.

## Syntax

`player.addItemCooldown(id, ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stick'` | Item subject to the cooldown. |
| `ticks` | `20` | Length of the item cooldown in game ticks. |

`player.addItemCooldown(id, ticks)` sets the delay for one item type. The cooldown starts when the player joins.

## Example

```javascript
// Apply an item cooldown.
PlayerEvents.loggedIn(event => {
	// Use the player who joined.
	const player = event.player
	// Delay stick use for 20 ticks.
	player.addItemCooldown('minecraft:stick', 20)
	console.info('Stick cooldown: ' + player.cooldowns.isOnCooldown(Item.of('minecraft:stick').item))
})
```

## What it does

The stick was on cooldown immediately after the call.
